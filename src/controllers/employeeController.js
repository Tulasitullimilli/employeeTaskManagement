const Employee = require('../model/employee.model');
const Task =  require("../model/task.model");

exports.createEmployee = async(req,res)=>{
    try{
        const employee = await Employee.create(req.body);
        res.status(201).json(employee)
    }catch(err){
        console.log("error",err)
    }
};

exports.getAllEmployees = async(req,res)=>{
    try{
        const employees = await Employee.find();
        res.status(200).json(employees)
    }catch(err){
        console.log("error",err)
    }
}

exports.getTasksByEmployee = async(req,res)=>{
    try{
        const tasks = await Task.find({employee:req.params.id}).populate("employee","name department")
        res.status(200).json(tasks);
    }catch(err){
       res.status(500).json({error:err.message})
    }
}