const express = require('express');
const { ProjectModel } = require('../model/Project.model');
const { auth } = require('../middleware/auth.middleware');
const { roleMiddleware } = require('../middleware/role.middleware');

const projectRouter = express.Router();

// Get all projects
projectRouter.get('/', auth, async (req, res) => {
    try {
        let projects;
        if (req.userRole === 'Admin') {
            projects = await ProjectModel.find().populate('createdBy', 'name email').populate('members', 'name email');
        } else {
            // Member sees projects they are added to
            projects = await ProjectModel.find({ members: req.userId }).populate('createdBy', 'name email').populate('members', 'name email');
        }
        res.status(200).send(projects);
    } catch (error) {
        res.status(500).send({ error: "Failed to fetch projects" });
    }
});

// Create a project (Admin only)
projectRouter.post('/', auth, roleMiddleware(['Admin']), async (req, res) => {
    try {
        const { name, description, members, dueDate } = req.body;
        const project = new ProjectModel({
            name,
            description,
            createdBy: req.userId,
            members: members || [],
            dueDate
        });
        await project.save();
        res.status(201).send(project);
    } catch (error) {
        res.status(500).send({ error: "Failed to create project" });
    }
});

module.exports = { projectRouter };
