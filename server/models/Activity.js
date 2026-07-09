const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    childProfileId: { type: String },
    type: {
      type: String,
      enum: ['story', 'game', 'coding', 'creative', 'reward', 'parent', 'admin', 'blog', 'profile'],
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    area: { type: String, required: true },
    xp: { type: Number, default: 0 },
  },
  { timestamps: true }
);

activitySchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Activity', activitySchema);
