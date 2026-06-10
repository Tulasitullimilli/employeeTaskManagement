const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
      title: {type:String,required:[true,'Title is required']},
  description: {type:String},
  status: {type:String,enum:['Pending','In Progress','Completed']}, // Pending, In Progress, Completed
  employee: {
    type:mongoose.Schema.Types.ObjectId,

  },
  dueDate: Date,
  createdAt: {type:Date,default:Date.now()}

})

module.exports = mongoose.model('Task',taskSchema)

