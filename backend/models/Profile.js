const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  skills: [{ type: String }],
  experience: { type: String },
  goals: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
