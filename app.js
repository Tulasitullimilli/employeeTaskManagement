const express = require('express');
const dotenv = require('dotenv');
const employeeRoutes = require('./src/router/employeeRouter')
const db  = require('./src/config/db');
const taskRoutes = require('./src/router/taskRouter')
dotenv.config();

db();

const app = express();

app.use(express.json());

app.use("/employees",employeeRoutes);
app.use("/tasks",taskRoutes)

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>console.log("Server running..."))