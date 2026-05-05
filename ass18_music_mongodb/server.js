const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// a) Create DB (auto when connected)
mongoose.connect('mongodb://127.0.0.1:27017/music');

// b) Collection (model)
const Song = mongoose.model("Song", {
    songname: String,
    film: String,
    director: String,
    singer: String,
    actor: String,
    actress: String
});


// c) Insert 5 songs
app.get('/insert', async (req,res)=>{
    await Song.insertMany([
        {songname:"A", film:"F1", director:"D1", singer:"S1"},
        {songname:"B", film:"F2", director:"D2", singer:"S2"},
        {songname:"C", film:"F3", director:"D1", singer:"S1"},
        {songname:"D", film:"F4", director:"D2", singer:"S3"},
        {songname:"E", film:"F5", director:"D3", singer:"S2"}
    ]);
    res.send("5 songs inserted");
});


// d) Count + list all
app.get('/all', async (req,res)=>{
    let data = await Song.find();
    res.send({count:data.length, data});
});


// e) Songs by director
// 👉 use: /director/D1
app.get('/director/:name', async (req,res)=>{
    let data = await Song.find({director:req.params.name});
    res.send(data);
});


// f) Director + singer
// 👉 use: /filter?director=D1&singer=S1
app.get('/filter', async (req,res)=>{
    let data = await Song.find({
        director: req.query.director,
        singer: req.query.singer
    });
    res.send(data);
});


// g) Delete song
// 👉 use: /delete/A
app.get('/delete/:name', async (req,res)=>{
    await Song.deleteOne({songname:req.params.name});
    res.send("Deleted");
});


// h) Add new song
// 👉 use: /add?songname=X&film=F&director=D&singer=S
app.get('/add', async (req,res)=>{
    await Song.create({
        songname: req.query.songname,
        film: req.query.film,
        director: req.query.director,
        singer: req.query.singer,
        actor: req.query.actor,
        actress: req.query.actress
    });
    res.send("Song added");
});


// i) Singer + film
// 👉 use: /search?singer=S1&film=F1
app.get('/search', async (req,res)=>{
    let data = await Song.find({
        singer: req.query.singer,
        film: req.query.film
    });
    res.send(data);
});


// j) Update actor & actress
// 👉 use: /update/A
app.get('/update/:name', async (req,res)=>{
    await Song.updateOne(
        {songname:req.params.name},
        {$set:{actor:"Actor", actress:"Actress"}}
    );
    res.send("Updated");
});


// k) Display in table (HTML from backend)
app.get('/table', async (req,res)=>{
    let data = await Song.find();

    let html = "<table border=1><tr><th>Song</th><th>Film</th><th>Director</th><th>Singer</th><th>Actor</th><th>Actress</th></tr>";

    data.forEach(x=>{
        html += `<tr>
        <td>${x.songname}</td>
        <td>${x.film}</td>
        <td>${x.director}</td>
        <td>${x.singer}</td>
        <td>${x.actor||""}</td>
        <td>${x.actress||""}</td>
        </tr>`;
    });

    html += "</table>";
    res.send(html);
});


app.listen(3000);