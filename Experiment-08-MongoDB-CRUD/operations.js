// Select database
const database = db.getSiblingDB("CollegeDB");

// Select collection
const students = database.students;

// CREATE - Insert student records
students.insertMany([
    {
        id: 4,
        name: "Anjali",
        branch: "ECE",
        year: 2
    },
    {
        id: 5,
        name: "Rohit",
        branch: "CSE",
        year: 2
    }
]);

print("Student records inserted successfully!");

// READ - Display all students
print("All Student Records:");
printjson(students.find().toArray());

// UPDATE - Update student details
students.updateOne(
    { id: 4 },
    { $set: { name: "Anjali Sharma" } }
);

print("Student record updated successfully!");

// READ - Display updated record
print("Updated Student Record:");
printjson(students.findOne({ id: 4 }));

// DELETE - Delete a student
students.deleteOne({ id: 5 });

print("Student record deleted successfully!");

// Display remaining records
print("Final Student Records:");
printjson(students.find().toArray());