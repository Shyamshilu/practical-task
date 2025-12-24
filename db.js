const sequelize=require('sequelize');

const db=new sequelize("mca","root","",{
    host:"localhost",
    dialect:"mysql",
});

db.authenticate()
.then(()=>{
    console.log("database connected");
})
.catch((error)=>{
    console.error("Error",error);
});

module.exports=db;