const express=require('express');
const fs=require('fs');

const app=express();
app.use(express.json());
app.use(express.static(__dirname));

app.get('/tasks',(req,res) => {
    let tasks=JSON.parse(fs.readFileSync('tasks.json'))
    res.json(tasks);

});

app.listen(3000);


