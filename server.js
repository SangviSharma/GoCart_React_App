const express = require("express");
const app= express();
app.use(express.json());

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/GoCart')
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Could not connect to MongoDB', err));

const employeeSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const Employee = mongoose.model('Employee', employeeSchema);
app.post('/employees', async (req, res) => {
    const response = await Employee.create(req.body);
    res.status(201).json({
        message: "Employee created successfully",
        data: response
    })
});
app.get('/employees', async (req, res) => {
    const response = await Employee.find();
    res.status(200).json({
        message: "Employees retrieved successfully",
        data: response
    })
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


