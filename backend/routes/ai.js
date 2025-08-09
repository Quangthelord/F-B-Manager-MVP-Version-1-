const express = require('express');
const router = express.Router();
const openaiService = require('../services/openaiService');
const Staff = require('../models/Staff');
const Schedule = require('../models/Schedule');

// Middleware to check if user is authenticated
const authMiddleware = require('../middleware/auth');

// Generate AI schedule
router.post('/generate-schedule', authMiddleware, async (req, res) => {
  try {
    const { staffIds, constraints, weekStart, weekEnd } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!staffIds || !Array.isArray(staffIds) || staffIds.length === 0) {
      return res.status(400).json({ error: 'Staff IDs are required' });
    }

    if (!weekStart || !weekEnd) {
      return res.status(400).json({ error: 'Week start and end dates are required' });
    }

    // Fetch staff data
    const staffData = await Staff.find({
      _id: { $in: staffIds },
      createdBy: userId,
      status: 'Active'
    }).select('-__v');

    if (staffData.length === 0) {
      return res.status(404).json({ error: 'No active staff found' });
    }

    // Generate schedule using AI
    const aiSchedule = await openaiService.generateSchedule(staffData, constraints);

    // Create schedule document
    const schedule = new Schedule({
      weekStart: new Date(weekStart),
      weekEnd: new Date(weekEnd),
      shifts: aiSchedule.shifts.map(shift => ({
        staffId: shift.staffId,
        day: shift.day,
        shiftType: shift.shiftType,
        startTime: shift.startTime,
        endTime: shift.endTime,
        hours: shift.hours,
        notes: shift.notes
      })),
      constraints: constraints,
      aiGenerated: true,
      aiPrompt: JSON.stringify({ staffIds, constraints }),
      createdBy: userId
    });

    // Validate schedule
    const validationErrors = schedule.validateSchedule();
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Generated schedule has validation errors',
        errors: validationErrors 
      });
    }

    await schedule.save();

    res.status(201).json({
      message: 'Schedule generated successfully',
      schedule: schedule,
      summary: aiSchedule.summary
    });

  } catch (error) {
    console.error('AI Schedule Generation Error:', error);
    res.status(500).json({ 
      error: 'Failed to generate schedule',
      message: error.message 
    });
  }
});

// Get AI recommendations for staff
router.post('/staff-recommendations', authMiddleware, async (req, res) => {
  try {
    const { staffIds, requirements } = req.body;
    const userId = req.user.id;

    // Fetch staff data
    const staffData = await Staff.find({
      _id: { $in: staffIds },
      createdBy: userId,
      status: 'Active'
    }).select('-__v');

    if (staffData.length === 0) {
      return res.status(404).json({ error: 'No active staff found' });
    }

    // Generate recommendations using AI
    const recommendations = await openaiService.generateStaffRecommendations(staffData, requirements);

    res.json({
      message: 'Recommendations generated successfully',
      recommendations: recommendations
    });

  } catch (error) {
    console.error('AI Recommendations Error:', error);
    res.status(500).json({ 
      error: 'Failed to generate recommendations',
      message: error.message 
    });
  }
});

// Validate OpenAI API key
router.get('/validate-api-key', authMiddleware, async (req, res) => {
  try {
    const isValid = await openaiService.validateAPIKey();
    
    res.json({
      valid: isValid,
      message: isValid ? 'API key is valid' : 'API key is invalid'
    });
  } catch (error) {
    console.error('API Key Validation Error:', error);
    res.status(500).json({ 
      error: 'Failed to validate API key',
      message: error.message 
    });
  }
});

// Get AI usage statistics
router.get('/usage-stats', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get AI-generated schedules count
    const aiSchedulesCount = await Schedule.countDocuments({
      createdBy: userId,
      aiGenerated: true
    });

    // Get total schedules count
    const totalSchedulesCount = await Schedule.countDocuments({
      createdBy: userId
    });

    // Get recent AI schedules
    const recentAISchedules = await Schedule.find({
      createdBy: userId,
      aiGenerated: true
    })
    .sort({ createdAt: -1 })
    .limit(5)
    .select('weekStart weekEnd totalHours totalStaff createdAt');

    res.json({
      aiSchedulesCount,
      totalSchedulesCount,
      aiUsagePercentage: totalSchedulesCount > 0 ? (aiSchedulesCount / totalSchedulesCount * 100).toFixed(2) : 0,
      recentAISchedules
    });

  } catch (error) {
    console.error('Usage Stats Error:', error);
    res.status(500).json({ 
      error: 'Failed to get usage statistics',
      message: error.message 
    });
  }
});

// Optimize existing schedule with AI
router.post('/optimize-schedule/:scheduleId', authMiddleware, async (req, res) => {
  try {
    const { scheduleId } = req.params;
    const userId = req.user.id;

    // Get existing schedule
    const existingSchedule = await Schedule.findOne({
      _id: scheduleId,
      createdBy: userId
    }).populate('shifts.staffId');

    if (!existingSchedule) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    // Get staff data for optimization
    const staffIds = [...new Set(existingSchedule.shifts.map(shift => shift.staffId._id))];
    const staffData = await Staff.find({
      _id: { $in: staffIds },
      createdBy: userId,
      status: 'Active'
    }).select('-__v');

    // Generate optimized schedule
    const optimizedSchedule = await openaiService.generateSchedule(staffData, existingSchedule.constraints);

    // Update existing schedule with optimized shifts
    existingSchedule.shifts = optimizedSchedule.shifts.map(shift => ({
      staffId: shift.staffId,
      day: shift.day,
      shiftType: shift.shiftType,
      startTime: shift.startTime,
      endTime: shift.endTime,
      hours: shift.hours,
      notes: shift.notes
    }));

    existingSchedule.aiGenerated = true;
    existingSchedule.aiPrompt = JSON.stringify({ 
      originalScheduleId: scheduleId,
      optimization: true 
    });

    await existingSchedule.save();

    res.json({
      message: 'Schedule optimized successfully',
      schedule: existingSchedule
    });

  } catch (error) {
    console.error('Schedule Optimization Error:', error);
    res.status(500).json({ 
      error: 'Failed to optimize schedule',
      message: error.message 
    });
  }
});

module.exports = router; 