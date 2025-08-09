const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  weekStart: {
    type: Date,
    required: [true, 'Week start date is required']
  },
  weekEnd: {
    type: Date,
    required: [true, 'Week end date is required']
  },
  shifts: [{
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff',
      required: true
    },
    day: {
      type: String,
      required: true,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    },
    shiftType: {
      type: String,
      required: true,
      enum: ['morning', 'evening', 'full', 'off', 'leave']
    },
    startTime: {
      type: String,
      required: function() { return this.shiftType !== 'off' && this.shiftType !== 'leave'; }
    },
    endTime: {
      type: String,
      required: function() { return this.shiftType !== 'off' && this.shiftType !== 'leave'; }
    },
    hours: {
      type: Number,
      min: 0,
      required: function() { return this.shiftType !== 'off' && this.shiftType !== 'leave'; }
    },
    notes: {
      type: String,
      maxlength: [200, 'Notes cannot exceed 200 characters']
    }
  }],
  constraints: {
    maxHoursPerWeek: {
      type: Number,
      default: 40,
      min: [0, 'Max hours cannot be negative']
    },
    minStaffPerShift: {
      type: Number,
      default: 2,
      min: [1, 'Min staff per shift must be at least 1']
    },
    maxStaffPerShift: {
      type: Number,
      default: 8,
      min: [1, 'Max staff per shift must be at least 1']
    },
    preferredShifts: [{
      type: String,
      enum: ['morning', 'evening', 'full']
    }],
    blackoutDates: [{
      type: Date
    }]
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  totalHours: {
    type: Number,
    default: 0
  },
  totalStaff: {
    type: Number,
    default: 0
  },
  aiGenerated: {
    type: Boolean,
    default: false
  },
  aiPrompt: {
    type: String,
    maxlength: [1000, 'AI prompt cannot exceed 1000 characters']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
scheduleSchema.index({ weekStart: 1, weekEnd: 1 });
scheduleSchema.index({ status: 1 });
scheduleSchema.index({ createdBy: 1 });
scheduleSchema.index({ 'shifts.staffId': 1 });

// Virtual for week number
scheduleSchema.virtual('weekNumber').get(function() {
  const start = new Date(this.weekStart);
  const oneJan = new Date(start.getFullYear(), 0, 1);
  return Math.ceil((((start - oneJan) / 86400000) + oneJan.getDay() + 1) / 7);
});

// Pre-save middleware to calculate totals
scheduleSchema.pre('save', function(next) {
  if (this.shifts) {
    this.totalHours = this.shifts.reduce((total, shift) => {
      return total + (shift.hours || 0);
    }, 0);
    
    const uniqueStaff = new Set(this.shifts.map(shift => shift.staffId.toString()));
    this.totalStaff = uniqueStaff.size;
  }
  next();
});

// Static method to find schedules by week
scheduleSchema.statics.findByWeek = function(startDate, endDate) {
  return this.find({
    weekStart: { $gte: startDate },
    weekEnd: { $lte: endDate }
  }).populate('shifts.staffId');
};

// Instance method to get staff schedule
scheduleSchema.methods.getStaffSchedule = function(staffId) {
  return this.shifts.filter(shift => 
    shift.staffId.toString() === staffId.toString()
  );
};

// Instance method to validate schedule
scheduleSchema.methods.validateSchedule = function() {
  const errors = [];
  
  // Check for overlapping shifts
  const staffShifts = {};
  this.shifts.forEach(shift => {
    if (!staffShifts[shift.staffId]) {
      staffShifts[shift.staffId] = [];
    }
    staffShifts[shift.staffId].push(shift);
  });
  
  // Validate each staff member's shifts
  Object.keys(staffShifts).forEach(staffId => {
    const shifts = staffShifts[staffId];
    const totalHours = shifts.reduce((total, shift) => total + (shift.hours || 0), 0);
    
    if (totalHours > this.constraints.maxHoursPerWeek) {
      errors.push(`Staff ${staffId} exceeds maximum hours per week`);
    }
  });
  
  return errors;
};

module.exports = mongoose.model('Schedule', scheduleSchema); 