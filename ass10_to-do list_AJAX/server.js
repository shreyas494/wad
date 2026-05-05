const express=require('express');
const fs=require('fs');

const app=express();
app.use(express.json());

app.use(express.static(__dirname));

//get task
app.get('/tasks', (req,res) => {
    let tasks=JSON.parse(fs.readFileSync('tasks.json'));
    res.json(tasks);
})

app.post('/add', (req,res) => {
    let tasks=JSON.parse(fs.readFileSync('tasks.json'));
    tasks.push(req.body.task);
    fs.writeFileSync('tasks.json', JSON.stringify(tasks));
    res.send('ok');
});

app.post('/delete', (req,res) => {
    let tasks=JSON.parse(fs.readFileSync('tasks.json'));
    tasks.splice(req.body.index,1);
    fs.writeFileSync('tasks.json', JSON.stringify(tasks));

    res.send('ok');


});

app.post('/edit',(req,res) => {
    let tasks=JSON.parse(fs.readFileSync('tasks.json'));
    tasks[req.body.index]=req.body.task;
    fs.writeFileSync('tasks.json',JSON.stringify(tasks));
    res.send('ok');     
    
 


});



app.listen(3000);   