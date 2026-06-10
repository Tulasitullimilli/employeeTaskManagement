const mongoose = require('mongoose')

const db =async()=>{
    try{
        const connectDB = await mongoose.connect("mongodb://localhost:27017/employeeTaskDB");
        console.log("Database Connected...")
    }catch(err){
        console.error("error",err.message)
    }
}

module.exports=db;