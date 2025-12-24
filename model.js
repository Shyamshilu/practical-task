const sequelize=require('sequelize');
const db=require('./db');
const express = require('express');

const inventory=db.define("inventory",{
    id:
    {
        type:sequelize.INTEGER,
        primaryKey:true,
        autoIncrement:true,
    },
    name:{
        type:sequelize.STRING,
        allowNull:false,
    },
    price:{
        type:sequelize.INTEGER,
        allowNull:false,
    },
    quantity:{
        type:sequelize.INTEGER,
        allowNull:false,
    },
    details:{
        type:sequelize.STRING,
        allowNull:false,
    },
    Imageurl:{
        type:sequelize.STRING,
        allowNull:false,
    },
});


db.sync()
.then(()=>{
    console.log("Table created");
})
.catch((error)=>{
    console.error("Fail to create table",error);
});


module.exports=inventory;