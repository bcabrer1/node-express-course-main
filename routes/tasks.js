const express = require('express');
const router = express.Router();

const {getAllTasks, createTask, getTask, updateTask, deleteTask} = 
require('../controllers/tasks');

// commented out the code below because we will use the router.route() method instead of router.get() method
router.route('/').get(getAllTasks).post(createTask);
router.route('/:id').get(getTask).patch(updateTask).delete(deleteTask);
module.exports =  router;

// on 26:58 in the video, we will use the router.route() method to chain the get and post methods together for the same route. This is a cleaner way to define routes that share the same path.