const express=require('express');
const fs=require('fs');

const app=express();
app.use(express.json());
app.use(express.static(__dirname));

app.get('/products',(req,res) => {
    let prod=JSON.parse(fs.readFileSync('products.json'));
    res.json(prod);
})


app.listen(3000);