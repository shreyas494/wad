const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// connect DB
mongoose.connect('mongodb://127.0.0.1:27017/bookstore');

// schema
const Book = mongoose.model("Book", {
    title: String,
    author: String,
    price: Number,
    genre: String
});


// ➤ Add new book
// use: /add?title=ABC&author=X&price=500&genre=Fiction
app.get('/add', async (req,res)=>{
    await Book.create({
        title: req.query.title,
        author: req.query.author,
        price: req.query.price,
        genre: req.query.genre
    });
    res.send("Book Added");
});


// ➤ View all books
// use: /all
app.get('/all', async (req,res)=>{
    let data = await Book.find();
    res.send(data);
});


// ➤ Update book
// use: /update/ABC
app.get('/update/:title', async (req,res)=>{
    await Book.updateOne(
        {title:req.params.title},
        {$set:{
            price:999,
            genre:"Updated"
        }}
    );
    res.send("Book Updated");
});


// ➤ Delete book
// use: /delete/ABC
app.get('/delete/:title', async (req,res)=>{
    await Book.deleteOne({title:req.params.title});
    res.send("Book Deleted");
});


app.listen(3000);