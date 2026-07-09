const express = require('express');
const Activity = require('../models/Activity');
const Story = require('../models/Story');
const Blog = require('../models/Blog');
const Notification = require('../models/Notification');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/dashboard/metrics
router.get('/metrics', protect, async (req, res) => {
  try {
    const userId = req.user._id;

    const totalStories = await Story.countDocuments({ createdBy: userId });
    const totalBlogs = await Blog.countDocuments({ publishedBy: userId });
    const totalActivities = await Activity.countDocuments({ userId });

    const gamesPlayed = await Activity.countDocuments({ userId, type: 'game' });
    const codingRuns = await Activity.countDocuments({ userId, type: 'coding' });
    const artworksSaved = await Activity.countDocuments({ userId, type: 'creative' });
    const rewardsUnlocked = await Activity.countDocuments({ userId, type: 'reward' });

    const activeProfile = req.user.childProfiles.find(
      (p) => p._id.toString() === req.user.activeChildProfileId
    ) || req.user.childProfiles[0];

    const totalXPEarned = activeProfile ? activeProfile.xp : 0;
    const totalProfiles = req.user.childProfiles.length;
    const screenTimeMinutes = Math.min(120, 18 + totalActivities * 3);

    const lastActivity = await Activity.findOne({ userId }).sort({ createdAt: -1 });
    const lastUpdated = lastActivity
      ? new Date(lastActivity.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : 'No activity yet';

    res.json({
      metrics: {
        storiesCreated: totalStories,
        gamesPlayed,
        codingRuns,
        artworksSaved,
        blogsPublished: totalBlogs,
        totalProfiles,
        rewardsUnlocked,
        totalXPEarned,
        screenTimeMinutes,
        lastUpdated,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/dashboard/activity
router.get('/activity', protect, async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const activities = await Activity.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    const formatted = activities.map((act) => ({
      id: act._id.toString(),
      type: act.type,
      title: act.title,
      description: act.description,
      area: act.area,
      xp: act.xp,
      profileId: act.childProfileId || '',
      timeLabel: new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: new Date(act.createdAt).getTime(),
    }));

    res.json({ activities: formatted });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/dashboard/activity
router.post('/activity', protect, async (req, res) => {
  try {
    const { type, title, description, area, xp } = req.body;

    const activity = await Activity.create({
      userId: req.user._id,
      childProfileId: req.user.activeChildProfileId,
      type,
      title,
      description: description || '',
      area: area || 'General',
      xp: xp || 0,
    });

    if (xp > 0 && req.user.activeChildProfileId) {
      const profile = req.user.childProfiles.id(req.user.activeChildProfileId);
      if (profile) {
        profile.xp += xp;
        profile.stars += Math.ceil(xp / 10);
        await req.user.save();
      }
    }

    res.status(201).json({ activity });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/dashboard/notifications
router.get('/notifications', protect, async (req, res) => {
  try {
    const notifications = await Notification.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/dashboard/notifications (admin only)
router.post('/notifications', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin only.' });
    }

    const { title, body, target } = req.body;

    const notification = await Notification.create({
      title,
      body,
      target: target || 'All Users',
      createdBy: req.user._id,
    });

    res.status(201).json({ notification });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/dashboard/admin/users (admin only)
router.get('/admin/users', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin only.' });
    }

    const users = await User.find().select('-password -pin').sort({ createdAt: -1 });
    const totalUsers = await User.countDocuments();

    res.json({ users, totalUsers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
