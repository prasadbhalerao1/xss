const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    username: { type: mongoose.Schema.Types.Mixed, required: true },
    password: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
