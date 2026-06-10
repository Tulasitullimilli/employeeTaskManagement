const express = require("express");
const { createEmployee, getAllEmployees, getTasksByEmployee } = require("../controllers/employeeController");

const router = express.Router();

router.post('/',createEmployee);
router.get('/',getAllEmployees);
router.get('/:id/tasks',getTasksByEmployee);

module.exports=router;
