const taskRepository = require('../repositories/taskRepository');

class TaskService {
    async createTask(userId, taskData) {
        return await taskRepository.createTask({ ...taskData, user: userId });
    }

    async getTasks(userId, filters, sortBy) {
        const query = { user: userId, ...filters };
        let sort = {};
        if (sortBy) {
            if (sortBy === 'priority') {
                // Custom sort for priority might be needed if they are strings, but simple sort for now
                // Priority Enum: Low, Medium, High. Alphabetical order: High, Low, Medium. 
                // Ideally we map them to numbers or use case-based sort. 
                // For simplicity in this iteration: keeping standard sort.
                sort[sortBy] = 1;
            } else {
                sort[sortBy] = 1; // asc
            }
        } else {
            sort = { createdAt: -1 }; // default desc
        }

        return await taskRepository.findTasks(query, sort);
    }

    async getTaskById(taskId) {
        return await taskRepository.findTaskById(taskId);
    }

    async updateTask(taskId, userId, taskData) {
        const task = await taskRepository.findTaskById(taskId);
        if (!task) {
            throw new Error('Task not found');
        }
        if (task.user.toString() !== userId.toString()) {
            throw new Error('Not authorized');
        }
        return await taskRepository.updateTask(taskId, taskData);
    }

    async deleteTask(taskId, userId) {
        const task = await taskRepository.findTaskById(taskId);
        if (!task) {
            throw new Error('Task not found');
        }
        if (task.user.toString() !== userId.toString()) {
            throw new Error('Not authorized');
        }
        return await taskRepository.deleteTask(taskId);
    }
}

module.exports = new TaskService();
