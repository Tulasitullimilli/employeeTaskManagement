const Task = require('../model/task.model');
const Employee = require("../model/employee.model");

exports.createTask=async (req,res)=>{
    try{
        const task=await Task.create(req.body);
        res.status(201).json(task);
    }catch(err){
        res.status(400).json({error:err.message})
    }
}

exports.getAllTasks=async(req,res)=>{
    try{
        const tasks = await Task.find().populate('employee','name department');
        res.status(200).json(tasks);
    }catch(err){
               res.status(400).json({error:err.message})

    }
}

exports.updateTaskStatus = async (req,res)=>{
    try{
        const task = await Task.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true,runValidators:true})
        if(!task){
            return res.status(400).json({error:"Task not found"})

        }
        res.status(200).json(task);
    }catch(err){
       res.status(400).json({error:err.message})

    }
}