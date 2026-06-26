require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware to parse JSON request bodies
app.use(express.json());

// MongoDB Atlas Connection Setup
mongoose.connect(process.env.atlasPort)
  .then(() => console.log('Successfully connected to MongoDB Atlas!'))
  .catch((err) => console.error('Database connection error:', err));

// Define Student Schema and Model Layout
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  course: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true }
});

const Student = mongoose.model('Student', studentSchema);

// --- CRUD API ENDPOINTS ---

// 1. CREATE: Add a brand new student profile
app.post('/students', async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    const savedStudent = await newStudent.save();
    res.status(201).json({ message: 'Student created successfully!', data: savedStudent });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 2. READ: Retrieve all active student listings
app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. UPDATE: Modify target student information using Roll Number
app.put('/students/:rollNumber', async (req, res) => {
  try {
    const updatedStudent = await Student.findOneAndUpdate(
      { rollNumber: req.params.rollNumber },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({ message: 'Requested student profile not found.' });
    }
    res.status(200).json({ message: 'Student updated successfully!', data: updatedStudent });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 4. DELETE: Permanently remove a student record using Roll Number
app.delete('/students/:rollNumber', async (req, res) => {
  try {
    const deletedStudent = await Student.findOneAndDelete({ rollNumber: req.params.rollNumber });
    if (!deletedStudent) {
      return res.status(404).json({ message: 'Requested student profile not found.' });
    }
    res.status(200).json({ message: 'Student record deleted successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start the Application Listener
app.listen(PORT, () => {
  console.log(`Server is up and running on port ${PORT}`);
});
