const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch(err => console.log('MongoDB Error:', err.message));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    branch: String,
    year: Number
});

// Student Model
const Student = mongoose.model('Student', studentSchema);

// GET - Get all students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// POST - Add student
app.post('/students', async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
});

// PUT - Update student
app.put('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
});

// DELETE - Delete student
app.delete('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});