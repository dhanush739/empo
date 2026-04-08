const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  skillsRequired: [{
    type: String
  }],
  authorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  applicants: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['Pending', 'Interviewing', 'Accepted', 'Rejected'], default: 'Pending' }
  }],
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Completed'],
    default: 'Open'
  }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
