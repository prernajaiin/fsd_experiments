// Select or create database
const database = db.getSiblingDB("CollegeDB");

// Create collection
database.createCollection("students");

print("Database and collection created successfully!");

// Insert student records
database.students.insertMany([
    {
        id: 1,
        name: "Prerna",
        branch: "ECE",
        year: 2
    },
    {
        id: 2,
        name: "Rahul",
        branch: "CSE",
        year: 2
    },
    {
        id: 3,
        name: "Aman",
        branch: "IT",
        year: 2
    }
]);

print("Student records inserted successfully!");

// Display all records
print("Student Records:");

printjson(database.students.find().toArray());

// Display database information
print("Database Name: " + database.getName());
print("Collection Name: students");