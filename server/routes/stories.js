const express = require('express');
const Story = require('../models/Story');
const Activity = require('../models/Activity');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/stories
router.get('/', protect, async (req, res) => {
  try {
    const { search, theme, limit = 50 } = req.query;
    const query = { isPublic: true };
    if (theme) query.theme = theme;
    if (search) query.$text = { $search: search };

    const stories = await Story.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .populate('createdBy', 'name avatar');

    res.json({ stories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/stories/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id).populate('createdBy', 'name avatar');
    if (!story) return res.status(404).json({ message: 'Story not found.' });

    story.readsCount += 1;
    await story.save();

    await Activity.create({
      userId: req.user._id,
      type: 'story',
      title: `Read story: ${story.title}`,
      description: `Opened story "${story.title}" for reading.`,
      area: 'AI Story Generator',
      xp: 0,
    });

    res.json({ story });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/stories
router.post('/', protect, async (req, res) => {
  try {
    const { title, theme, character, adventureType, content, hindiContent, image } = req.body;

    if (!title || !content || content.length === 0) {
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    const story = await Story.create({
      title,
      theme: theme || 'Space Explorers 🚀',
      character: character || 'Sparky the robot',
      adventureType: adventureType || 'Magic Quest',
      content,
      hindiContent: hindiContent || [],
      image: image || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
      readsCount: 0,
      createdBy: req.user._id,
    });

    await Activity.create({
      userId: req.user._id,
      type: 'story',
      title: `Created story: ${story.title}`,
      description: `New story "${story.title}" added to library.`,
      area: 'AI Story Generator',
      xp: 85,
    });

    res.status(201).json({ story });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/stories/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) return res.status(404).json({ message: 'Story not found.' });

    if (story.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this story.' });
    }

    await story.deleteOne();

    await Activity.create({
      userId: req.user._id,
      type: 'admin',
      title: `Deleted story: ${story.title}`,
      description: `Story "${story.title}" removed from library.`,
      area: 'Admin Panel',
      xp: 0,
    });

    res.json({ message: 'Story deleted.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
