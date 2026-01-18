const express = require('express');
const router = express.Router();
const {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { check } = require('express-validator');

const validateTask = [
    check('title', 'Title is required').not().isEmpty(),
];

// All routes are protected
router.use(protect);

router.route('/').get(getTasks).post(validateTask, createTask);
router.route('/:id').put(updateTask).delete(deleteTask);

module.exports = router;
