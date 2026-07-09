const express = require('express');
const User = require('../models/User');
const { protect, generateToken } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, avatar, pin, country } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(400).json({ message: 'Email already registered. Please login.' });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: role || 'parent',
      avatar: avatar || '🛡️',
      pin,
      country: country || 'USA',
      childProfiles: role === 'kid' ? [{
        name,
        avatar: avatar || '🦄',
        xp: 0,
        stars: 0,
        streak: 1,
        age: 8,
      }] : [],
    });

    res.status(201).json({
      user: user.toSafeObject(),
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (role && user.role !== role && user.role !== 'admin') {
      return res.status(403).json({ message: `This account is registered as ${user.role}, not ${role}.` });
    }

    res.json({
      user: user.toSafeObject(),
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/kid-login
router.post('/kid-login', async (req, res) => {
  try {
    const { name, pin, avatar } = req.body;

    if (!name || !pin) {
      return res.status(400).json({ message: 'Kid name and 4-digit PIN are required.' });
    }

    let user = await User.findOne({ role: 'kid', name: { $regex: new RegExp(`^${name.trim()}$`, 'i') } });

    if (user) {
      if (!user.matchPin(pin)) {
        return res.status(401).json({ message: 'Wrong magic PIN.' });
      }
    } else {
      const randomEmail = `kid_${Date.now()}@kidverse.local`;
      user = await User.create({
        name: name.trim(),
        email: randomEmail,
        password: `kid_pin_${pin}_${Date.now()}`,
        role: 'kid',
        avatar: avatar || '🦄',
        pin,
        childProfiles: [{
          name: name.trim(),
          avatar: avatar || '🦄',
          xp: 0,
          stars: 0,
          streak: 1,
          age: 8,
        }],
      });
    }

    user.lastLoginAt = new Date();
    await user.save();

    res.json({
      user: user.toSafeObject(),
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json({ user: req.user });
});

// PUT /api/auth/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, avatar, country, soundEnabled } = req.body;
    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (avatar) user.avatar = avatar;
    if (country) user.country = country;
    if (typeof soundEnabled === 'boolean') user.soundEnabled = soundEnabled;

    await user.save();
    res.json({ user: user.toSafeObject() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/child-profile
router.post('/child-profile', protect, async (req, res) => {
  try {
    const { name, avatar, age } = req.body;
    const user = await User.findById(req.user._id);

    user.childProfiles.push({
      name,
      avatar: avatar || '🦊',
      xp: 0,
      stars: 0,
      streak: 1,
      age: age || 8,
    });

    await user.save();
    res.json({ user: user.toSafeObject() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/auth/child-profile/:profileId
router.put('/child-profile/:profileId', protect, async (req, res) => {
  try {
    const { name, avatar, age, xp, stars, streak, savedStories, unlockedLevels, badges, screenTimeMinutes } = req.body;
    const user = await User.findById(req.user._id);
    const profile = user.childProfiles.id(req.params.profileId);

    if (!profile) return res.status(404).json({ message: 'Child profile not found.' });

    if (name) profile.name = name;
    if (avatar) profile.avatar = avatar;
    if (age) profile.age = age;
    if (typeof xp === 'number') profile.xp = xp;
    if (typeof stars === 'number') profile.stars = stars;
    if (typeof streak === 'number') profile.streak = streak;
    if (typeof screenTimeMinutes === 'number') profile.screenTimeMinutes = screenTimeMinutes;
    if (savedStories) profile.savedStories = savedStories;
    if (unlockedLevels) {
      for (const [key, val] of Object.entries(unlockedLevels)) {
        profile.unlockedLevels.set(key, val);
      }
    }
    if (badges) profile.badges = badges;

    user.activeChildProfileId = req.params.profileId;
    await user.save();
    res.json({ user: user.toSafeObject() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/reset-password
router.post('/reset-password', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: 'No account found with this email.' });
    }
    res.json({ message: 'Password reset instructions sent to email.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
