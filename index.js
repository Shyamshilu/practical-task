const express=require('express');
const sequelize=require('sequelize');
const Router=require('../db.json/route');

const app=express();
const port=3000;
app.use(express.json());
app.use('/product',Router);


app.listen(port,()=>{
    console.log(`server is running at 127.0.0.`+port);
});