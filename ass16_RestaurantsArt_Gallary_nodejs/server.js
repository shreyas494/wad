const express=require('express');
const fs=require('fs');

const app=express();
app.use(express.json());
app.use(express.static(__dirname));

// app.get('/gallery',(req,res) => {
//     let gallery=JSON.parse(fs.readFileSunc('gallery.json'));
//     res.json(gallery);
// });

app.listen(3000);

