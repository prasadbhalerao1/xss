const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: { type: mongoose.Schema.Types.Mixed, required: true },
    content: { type: mongoose.Schema.Types.Mixed, required: true },
    userId: { type: mongoose.Schema.Types.Mixed, required: true },
    isPublic: { type: mongoose.Schema.Types.Mixed, default: true },
    comments: [{ body: mongoose.Schema.Types.Mixed }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
