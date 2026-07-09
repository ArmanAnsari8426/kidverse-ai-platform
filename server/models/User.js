const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const childProfileSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  avatar: { type: String, default: '🦄' },
  xp: { type: Number, default: 0 },
  stars: { type: Number, default: 0 },
  streak: { type: Number, default: 1 },
  age: { type: Number, default: 8, min: 4, max: 14 },
  screenTimeMinutes: { type: Number, default: 30 },
  savedStories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Story' }],
  unlockedLevels: {
    type: Map,
    of: Number,
    default: {},
  },
  badges: [
    {
      badgeId: { type: String },
      earned: { type: Boolean, default: false },
      date: { type: String, default: '' },
    },
  ],
}, { _id: true });

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    role: {
      type: String,
      enum: ['kid', 'parent', 'teacher', 'admin'],
      default: 'parent',
    },
    avatar: { type: String, default: '🛡️' },
    pin: { type: String },
    country: { type: String, enum: ['USA', 'India'], default: 'USA' },
    soundEnabled: { type: Boolean, default: true },
    childProfiles: [childProfileSchema],
    activeChildProfileId: { type: String },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.matchPin = function (enteredPin) {
  return this.pin === enteredPin;
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.pin;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
