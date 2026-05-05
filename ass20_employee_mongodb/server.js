const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// connect DB
mongoose.connect('mongodb://127.0.0.1:27017/employeeDB');

// schema
const Employee = mongoose.model("Employee", {
    name: String,
    department: String,
    designation: String,
    salary: Number,
    joiningDate: String
});


// ➤ Add new employee
// use: /add?name=A&department=IT&designation=Dev&salary=50000&date=2024-01-01
app.get('/add', async (req,res)=>{
    await Employee.create({
        name: req.query.name,
        department: req.query.department,
        designation: req.query.designation,
        salary: req.query.salary,
        joiningDate: req.query.date
    });
    res.send("Employee Added");
});


// ➤ View all employees
// use: /all
app.get('/all', async (req,res)=>{
    let data = await Employee.find();
    res.send(data);
});


// ➤ Update employee
// use: /update/A
app.get('/update/:name', async (req,res)=>{
    await Employee.updateOne(
        {name:req.params.name},
        {$set:{
            department:"UpdatedDept",
            designation:"UpdatedRole",
            salary:99999
        }}
    );
    res.send("Employee Updated");
});


// ➤ Delete employee
// use: /delete/A
app.get('/delete/:name', async (req,res)=>{
    await Employee.deleteOne({name:req.params.name});
    res.send("Employee Deleted");
});


app.listen(3000);