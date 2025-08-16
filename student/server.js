const express = require("express");
const path = require("path");
const db = require("./db");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Serve the HTML file
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// GET all students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results); 
  });
});

// POST new student
app.post("/students", (req, res) => {
  const { name, age, grade, email } = req.body;
  const sql = "INSERT INTO students (name, age, grade, email) VALUES (?, ?, ?, ?)";
  const values = [name, age, grade, email];

  db.query(sql, values, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Student added successfully!", studentId: result.insertId });
  });
});

// Listen on port 5000
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
