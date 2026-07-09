const mongoose = require('mongoose');

const storySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    theme: { type: String, required: true },
    character: { type: String, required: true },
    adventureType: { type: String, required: true },
    content: { type: [String], required: true },
    hindiContent: { type: [String], default: [] },
    image: { type: String, default: '' },
    readsCount: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true }
);

storySchema.index({ title: 'text', theme: 'text', character: 'text' });

module.exports = mongoose.model('Story', storySchema);
