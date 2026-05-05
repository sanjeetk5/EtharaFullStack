const express = require('express');
const { TaskModel } = require('../model/Task.model');
const { auth } = require('../middleware/auth.middleware');
const { roleMiddleware } = require('../middleware/role.middleware');

const taskRouter = express.Router();

// Get tasks for a specific project
taskRouter.get('/project/:projectId', auth, async (req, res) => {
    try {
        const tasks = await TaskModel.find({ project: req.params.projectId })
            .populate('assignedTo', 'name email')
            .populate('project', 'name');
        res.status(200).send(tasks);
    } catch (error) {
        res.status(500).send({ error: "Failed to fetch tasks" });
    }
});

// Get tasks assigned to the current user
taskRouter.get('/my-tasks', auth, async (req, res) => {
    try {
        const tasks = await TaskModel.find({ assignedTo: req.userId })
            .populate('project', 'name');
        res.status(200).send(tasks);
    } catch (error) {
        res.status(500).send({ error: "Failed to fetch your tasks" });
    }
});

// Create a task
taskRouter.post('/', auth, roleMiddleware(['Admin']), async (req, res) => {
    try {
        const { title, description, project, assignedTo, dueDate } = req.body;
        const task = new TaskModel({
            title,
            description,
            project,
            assignedTo,
            dueDate
        });
        await task.save();
        res.status(201).send(task);
    } catch (error) {
        res.status(500).send({ error: "Failed to create task" });
    }
});

// Update task status
taskRouter.put('/:id/status', auth, async (req, res) => {
    try {
        const { status } = req.body;
        const task = await TaskModel.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!task) {
            return res.status(404).send({ error: "Task not found" });
        }
        res.status(200).send(task);
    } catch (error) {
        res.status(500).send({ error: "Failed to update task status" });
    }
});

module.exports = { taskRouter };
