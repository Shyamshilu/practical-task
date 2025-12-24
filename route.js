const sequelize=require('sequelize');
const express=require('express');
const Router=express.Router();
const Controller=require('../db.json/controller');


Router.get('/index',Controller.index);
Router.post('/store',Controller.store);
Router.get('/update/:id',Controller.update);
Router.delete('/delete/:id',Controller.delete);
Router.get('/show/:id',Controller.show);

module.exports=Router;