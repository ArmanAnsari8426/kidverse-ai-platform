const express = require('express');
const Blog = require('../models/Blog');
const Activity = require('../models/Activity');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/blogs
router.get('/', protect, async (req, res) => {
  try {
    const { category, search, limit = 50 } = req.query;
    const query = { isPublished: true };
    if (category && category !== 'All') query.category = category;
    if (search) query.$text = { $search: search };

    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .populate('publishedBy', 'name avatar');

    res.json({ blogs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/blogs/:slug
router.get('/:slug', protect, async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug }).populate('publishedBy', 'name avatar');
    if (!blog) return res.status(404).json({ message: 'Blog not found.' });
    res.json({ blog });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/blogs (admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, category, author, excerpt, content, image, keywords, readTime } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const existing = await Blog.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: 'A blog with a similar title already exists.' });
    }

    const blog = await Blog.create({
      title,
      slug,
      category: category || 'Coding for Kids',
      readTime: readTime || '5 min read',
      author: author || req.user.name,
      excerpt: excerpt || '',
      content,
      image: image || 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
      keywords: keywords || [],
      publishedBy: req.user._id,
    });

    await Activity.create({
      userId: req.user._id,
      type: 'blog',
      title: `Published blog: ${blog.title}`,
      description: blog.excerpt,
      area: 'Educational Blog',
      xp: 0,
    });

    res.status(201).json({ blog });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/blogs/:id (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found.' });

    await blog.deleteOne();

    await Activity.create({
      userId: req.user._id,
      type: 'blog',
      title: `Deleted blog: ${blog.title}`,
      description: `Blog "${blog.title}" removed.`,
      area: 'Admin Panel',
      xp: 0,
    });

    res.json({ message: 'Blog deleted.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
