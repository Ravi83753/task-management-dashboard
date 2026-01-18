const Task = require('../models/Task');

class TaskRepository {
    async createTask(taskData) {
        return await Task.create(taskData);
    }

    async findTasks(query, sort) {
        return await Task.find(query).sort(sort);
    }

    async findTaskById(id) {
        return await Task.findById(id);
    }

    async updateTask(id, taskData) {
        return await Task.findByIdAndUpdate(id, taskData, {
            new: true,
            runValidators: true,
        });
    }

    async deleteTask(id) {
        return await Task.findByIdAndDelete(id);
    }
}

module.exports = new TaskRepository();
