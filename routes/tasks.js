const express = require('express');
const router = express.Router();

const {getAllTasks, createTask, getTask, updateTask, deleteTask} = require('../controllers/tasks');

// commented out the code below because we will use the router.route() method instead of router.get() method
router.route('/').get(getAllTasks) 

module.exports =  router;