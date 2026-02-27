const express = require('express'); 
const app = express(); 
const tasks = require('./routes/tasks');

// middleware

app.use(express.json())



// routes
app.get('/hello', (req , res)=>{
    res.send('Task Manager App');
})

app.use('/api/v1/tasks', tasks);



/*
app.get('/api/v1/tasks', (req, res) => {
    res.send('Get all tasks');
});

app.post('/api/v1/tasks', (req, res) => {
    res.send('Create a new task');
});

app.get('/api/v1/tasks/:id', (req, res) => {
    res.send(`Get task with id ${req.params.id}`);
});

app.patch('/api/v1/tasks/:id', (req, res) => {
    res.send(`Update task with id ${req.params.id}`);
});
app.delete('/api/v1/tasks/:id', (req, res) => {
    res.send(`Delete task with id ${req.params.id}`);
});

*/

const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`Server is listening on port ${port}...`));
