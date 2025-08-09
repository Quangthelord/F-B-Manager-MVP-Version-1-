const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Staff name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    match: [/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number']
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    enum: ['Manager', 'Chef', 'Server', 'Bartender', 'Host', 'Kitchen Staff', 'Other'],
    default: 'Other'
  },
  skills: [{
    type: String,
    trim: true
  }],
  experience: {
    type: Number,
    min: [0, 'Experience cannot be negative'],
    default: 0
  },
  availability: {
    monday: { type: Boolean, default: true },
    tuesday: { type: Boolean, default: true },
    wednesday: { type: Boolean, default: true },
    thursday: { type: Boolean, default: true },
    friday: { type: Boolean, default: true },
    saturday: { type: Boolean, default: true },
    sunday: { type: Boolean, default: true }
  },
  preferredShifts: {
    type: String,
    enum: ['Morning', 'Evening', 'Both', 'Flexible'],
    default: 'Flexible'
  },
  hourlyRate: {
    type: Number,
    min: [0, 'Hourly rate cannot be negative'],
    default: 0
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'On Leave'],
    default: 'Active'
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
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

// Index for better query performance
staffSchema.index({ email: 1 });
staffSchema.index({ role: 1 });
staffSchema.index({ status: 1 });
staffSchema.index({ createdBy: 1 });

// Virtual for full name
staffSchema.virtual('fullName').get(function() {
  return this.name;
});

// Pre-save middleware
staffSchema.pre('save', function(next) {
  // Convert skills to lowercase for consistency
  if (this.skills && this.skills.length > 0) {
    this.skills = this.skills.map(skill => skill.toLowerCase().trim());
  }
  next();
});

// Static method to find staff by role
staffSchema.statics.findByRole = function(role) {
  return this.find({ role, status: 'Active' });
};

// Instance method to get availability summary
staffSchema.methods.getAvailabilitySummary = function() {
  const availableDays = Object.keys(this.availability).filter(day => this.availability[day]);
  return `${availableDays.length} days available`;
};

module.exports = mongoose.model('Staff', staffSchema); 