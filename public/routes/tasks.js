const express = require('express'); 
const router = express.Router();
const tasks = require('./routes/tasks');

// middleware

app.use(express.json());



// routes
app.get('/hello', (req, res) => {
    res.send('Task Manager App');
});


app.use('/api/v1/tasks', tasks);


module.exports = router;

