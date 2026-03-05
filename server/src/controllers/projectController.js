const { Project } = require('../models');
const { compileLaTeX } = require('../utils/compileLaTeX');

// @route GET /api/projects
const getProjects = async (req, res) => {
    try {
        const projects = await Project.findAll({
            where: { ownerId: req.user.id },
            order: [['updatedAt', 'DESC']],
        });
        // Frontend expects _id, so we map the id to _id
        const mappedProjects = projects.map(p => ({
            ...p.toJSON(),
            _id: p.id
        }));
        res.json(mappedProjects);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route GET /api/projects/:id
const getProject = async (req, res) => {
    try {
        const project = await Project.findOne({
            where: { id: req.params.id, ownerId: req.user.id }
        });
        if (!project) return res.status(404).json({ message: 'Project not found' });
        res.json({ ...project.toJSON(), _id: project.id });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route POST /api/projects
const createProject = async (req, res) => {
    try {
        const { title } = req.body;
        const project = await Project.create({
            ownerId: req.user.id,
            title: title || 'Untitled Project',
        });
        res.status(201).json({ ...project.toJSON(), _id: project.id });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route PUT /api/projects/:id
const updateProject = async (req, res) => {
    try {
        const { title, content } = req.body;
        const project = await Project.findOne({
            where: { id: req.params.id, ownerId: req.user.id }
        });
        if (!project) return res.status(404).json({ message: 'Project not found' });

        if (title !== undefined) project.title = title;
        if (content !== undefined) project.content = content;

        await project.save();
        res.json({ ...project.toJSON(), _id: project.id });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route DELETE /api/projects/:id
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOne({
            where: { id: req.params.id, ownerId: req.user.id }
        });
        if (!project) return res.status(404).json({ message: 'Project not found' });

        await project.destroy();
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @route POST /api/projects/:id/compile
const compileProject = async (req, res) => {
    try {
        const project = await Project.findOne({
            where: { id: req.params.id, ownerId: req.user.id }
        });
        if (!project) return res.status(404).json({ message: 'Project not found' });

        const { content } = req.body;
        const latexContent = content || project.content;

        const pdfBuffer = await compileLaTeX(latexContent);

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': `inline; filename="${project.title}.pdf"`,
            'Content-Length': pdfBuffer.length,
        });

        res.send(pdfBuffer);
    } catch (error) {
        res.status(500).json({ message: 'Compilation failed', error: error.message });
    }
};

module.exports = { getProjects, getProject, createProject, updateProject, deleteProject, compileProject };
