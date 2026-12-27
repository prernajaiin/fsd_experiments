const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://mongo:27017/CollegeDB')
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch(err => console.log('MongoDB Error:', err.message));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    branch: String
});

const Student = mongoose.model('Student', studentSchema);

// Home Route
app.get('/', (req, res) => {
    res.send('Node.js and MongoDB running with Docker!');
});

// Get Students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// Add Student
app.post('/students', async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});