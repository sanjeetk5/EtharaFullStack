const mongoose = require('mongoose');

const TaskSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'project', required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
    status: { type: String, enum: ['Todo', 'In Progress', 'Done'], default: 'Todo' },
    dueDate: { type: Date }
}, { timestamps: true });

const TaskModel = mongoose.model('task', TaskSchema);

module.exports = { TaskModel };
