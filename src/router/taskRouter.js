const express = require('express');
const { createTask, getAllTasks, updateTaskStatus } = require('../controllers/taskController');

const router = express.Router();

router.post('/',createTask);
router.get('/',getAllTasks);
router.patch('/:id/status',updateTaskStatus)

module.exports=router;
