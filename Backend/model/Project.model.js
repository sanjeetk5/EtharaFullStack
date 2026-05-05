const mongoose = require('mongoose');

const ProjectSchema = mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'user' }],
    dueDate: { type: Date }
}, { timestamps: true });

const ProjectModel = mongoose.model('project', ProjectSchema);

module.exports = { ProjectModel };
