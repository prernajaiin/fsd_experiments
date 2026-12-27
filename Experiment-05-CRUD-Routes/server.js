const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Sample student data
let students = [
    { id: 1, name: 'Prerna', branch: 'ECE' },
    { id: 2, name: 'Rahul', branch: 'CSE' }
];

// GET - Display all students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST - Add a new student
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        branch: req.body.branch
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// PUT - Update student details
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    student.name = req.body.name ?? student.name;
    student.branch = req.body.branch ?? student.branch;

    res.json(student);
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const exists = students.some(s => s.id === id);

    if (!exists) {
        return res.status(404).json({ message: 'Student not found' });
    }

    students = students.filter(s => s.id !== id);
    res.json({ message: 'Student deleted successfully' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});