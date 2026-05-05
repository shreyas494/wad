const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// a) DB create (auto)
mongoose.connect('mongodb://127.0.0.1:27017/student');

// b) collection
const Student = mongoose.model("studentmarks", {
    name: String,
    roll: Number,
    WAD: Number,
    CC: Number,
    DSBDA: Number,
    CNS: Number,
    AI: Number
});


// c) insert data
app.get('/insert', async (req,res)=>{
    await Student.insertMany([
        {name:"A", roll:1, WAD:25, CC:30, DSBDA:22, CNS:28, AI:26},
        {name:"B", roll:2, WAD:15, CC:20, DSBDA:18, CNS:25, AI:19},
        {name:"C", roll:3, WAD:30, CC:35, DSBDA:28, CNS:32, AI:31},
        {name:"D", roll:4, WAD:10, CC:15, DSBDA:12, CNS:18, AI:14}
    ]);
    res.send("Inserted");
});


// d) count + all
app.get('/all', async (req,res)=>{
    let data = await Student.find();
    res.send({count:data.length, data});
});


// e) DSBDA > 20
app.get('/dsbda', async (req,res)=>{
    let data = await Student.find({DSBDA:{$gt:20}}, {name:1,_id:0});
    res.send(data);
});


// f) increase marks by 10 (for given name)
// use: /update/A
app.get('/update/:name', async (req,res)=>{
    await Student.updateOne(
        {name:req.params.name},
        {$inc:{WAD:10, CC:10, DSBDA:10, CNS:10, AI:10}}
    );
    res.send("Updated");
});


// g) marks > 25 in all subjects
app.get('/all25', async (req,res)=>{
    let data = await Student.find({
        WAD:{$gt:25},
        CC:{$gt:25},
        DSBDA:{$gt:25},
        CNS:{$gt:25},
        AI:{$gt:25}
    }, {name:1,_id:0});
    res.send(data);
});


// h) less than 40 in Maths & Science
// (assume Maths=WAD, Science=CNS)
app.get('/less40', async (req,res)=>{
    let data = await Student.find({
        WAD:{$lt:40},
        CNS:{$lt:40}
    }, {name:1,_id:0});
    res.send(data);
});


// i) delete student
// use: /delete/A
app.get('/delete/:name', async (req,res)=>{
    await Student.deleteOne({name:req.params.name});
    res.send("Deleted");
});


// j) table display
app.get('/table', async (req,res)=>{
    let data = await Student.find();

    let html = "<table border=1><tr><th>Name</th><th>Roll</th><th>WAD</th><th>DSBDA</th><th>CNS</th><th>CC</th><th>AI</th></tr>";

    data.forEach(x=>{
        html += `<tr>
        <td>${x.name}</td>
        <td>${x.roll}</td>
        <td>${x.WAD}</td>
        <td>${x.DSBDA}</td>
        <td>${x.CNS}</td>
        <td>${x.CC}</td>
        <td>${x.AI}</td>
        </tr>`;
    });

    html += "</table>";
    res.send(html);
});


app.listen(3000);