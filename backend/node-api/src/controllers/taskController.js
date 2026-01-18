const taskService = require('../services/taskService');

const getTasks = async (req, res, next) => {
    try {
        const { status, priority, search, sort } = req.query;
        const filters = {};
        if (status) filters.status = status;
        if (priority) filters.priority = priority;
        if (search) {
            filters.title = { $regex: search, $options: 'i' };
        }

        const tasks = await taskService.getTasks(req.user.id, filters, sort);
        res.json(tasks);
    } catch (error) {
        next(error);
    }
};

const createTask = async (req, res, next) => {
    try {
        const task = await taskService.createTask(req.user.id, req.body);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const task = await taskService.updateTask(req.params.id, req.user.id, req.body);
        res.json(task);
    } catch (error) {
        if (error.message === 'Task not found') res.status(404);
        if (error.message === 'Not authorized') res.status(401);
        next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        await taskService.deleteTask(req.params.id, req.user.id);
        res.json({ id: req.params.id });
    } catch (error) {
        if (error.message === 'Task not found') res.status(404);
        if (error.message === 'Not authorized') res.status(401);
        next(error);
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};
