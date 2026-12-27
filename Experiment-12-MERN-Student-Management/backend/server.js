const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/StudentDB')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    branch: String
});

const Student = mongoose.model('Student', studentSchema);

// Get all students
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// Add student
app.post('/students', async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
});

// Update student
app.put('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
});

// Delete student
app.delete('/students/:id', async (req, res) => {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
});

app.listen(5000, () => {
    console.log('Backend running at http://localhost:5000');
});