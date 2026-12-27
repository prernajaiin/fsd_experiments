import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [branch, setBranch] = useState('');
    const [editId, setEditId] = useState(null);

    const API = 'http://localhost:5000/students';

    // Fetch students
    const getStudents = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();
            setStudents(data);
        } catch (error) {
            console.log('Error fetching students:', error);
        }
    };

    useEffect(() => {
        getStudents();
    }, []);

    // Add or update student
    const handleSubmit = async (e) => {
        e.preventDefault();

        const student = { name, email, branch };

        try {
            if (editId) {
                await fetch(`${API}/${editId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(student)
                });
            } else {
                await fetch(API, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(student)
                });
            }

            setName('');
            setEmail('');
            setBranch('');
            setEditId(null);
            getStudents();
        } catch (error) {
            console.log('Error saving student:', error);
        }
    };

    // Edit student
    const editStudent = (student) => {
        setName(student.name);
        setEmail(student.email);
        setBranch(student.branch);
        setEditId(student._id);
    };

    // Delete student
    const deleteStudent = async (id) => {
        try {
            await fetch(`${API}/${id}`, {
                method: 'DELETE'
            });
            getStudents();
        } catch (error) {
            console.log('Error deleting student:', error);
        }
    };

    return (
        <div className="container">
            <h1>Student Management System</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    required
                />

                <button type="submit">
                    {editId ? 'Update Student' : 'Add Student'}
                </button>
            </form>

            <h2>Student List</h2>

            {students.map((student) => (
                <div className="student" key={student._id}>
                    <div>
                        <strong>{student.name}</strong>
                        <p>{student.email}</p>
                        <p>{student.branch}</p>
                    </div>

                    <button onClick={() => editStudent(student)}>
                        Edit
                    </button>

                    <button onClick={() => deleteStudent(student._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default App;