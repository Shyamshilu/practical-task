const { error } = require('node:console');
const inv = require('./model');
const db=require('../db.json/db');

exports.index=(req,res)=>{
    inv.findAll()
    .then((products)=>{
        console.log("Product retrived",products);
        res.send({message:"products",data:all});
    })
    .catch((error)=>{
        console.log("Fail to retrive data",error);
        res.send({message:"Fail to retrive",data:error});
    });
};


exports.store=(req,res)=>{
    inv.create(req.body)
    .then(()=>{
        console.log("product inserted",req.body);
    })
    .catch((error)=>{
        console.log("Fail to add data",error);
        res.send({message:"Fail to add",data:error});
    });
};

exports.update=(req,res)=>{
    inv.update(req.body,{where:{id:req.params.id}})
    .then((updateproduct)=>{
        console.log("Product updated",updateproduct);
        res.send({message:"Product updated",data:updateproduct});
    })
    .catch((error)=>{
        console.log("Fail to update data",error);
        res.send({message:"Fail to update",data:error});
    });
};

exports.delete=(req,res)=>{
    inv.destroy({where:{id:req.params.id}})
    .then((deleteproduct)=>{
        console.log("product deleted",deleteproduct);
        res.send({message:"Product deleted",data:deleteproduct});
    })
    .catch((error)=>{
        console.errror("Fail to delete",error);
        res.send({message:"Fail to delete",data:error});
    });
};

exports.show=(req,res)=>{
    inv.findByPk(req.params.id)
    .then((product)=>{
        console.log("product retrived",product);
        res.send({message:"product retrive",data:product});
    })
        .catch((error)=>{
            console.log("Fail to retrive product",error);
            res.send({message:"Fail to retrive",data:error});
        }); 
    };