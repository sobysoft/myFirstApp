const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all students
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM students ORDER BY created_at DESC';
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching students:', err);
      return res.status(500).json({ error: 'Error fetching students' });
    }
    res.json({
      success: true,
      data: results
    });
  });
});

// GET single student by ID
router.get('/:id', (req, res) => {
  const sql = 'SELECT * FROM students WHERE id = ?';
  
  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      console.error('Error fetching student:', err);
      return res.status(500).json({ error: 'Error fetching student' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({
      success: true,
      data: results[0]
    });
  });
});

// POST create new student
router.post('/', (req, res) => {
  const { name, email, age, grade } = req.body;
  
  // Basic validation
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  const sql = 'INSERT INTO students (name, email, age, grade) VALUES (?, ?, ?, ?)';
  
  db.query(sql, [name, email, age, grade], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'Email already exists' });
      }
      console.error('Error creating student:', err);
      return res.status(500).json({ error: 'Error creating student' });
    }
    
    res.json({
      success: true,
      message: 'Student created successfully',
      data: {
        id: results.insertId,
        name,
        email,
        age,
        grade
      }
    });
  });
});

// PUT update student
router.put('/:id', (req, res) => {
  const { name, email, age, grade } = req.body;
  const studentId = req.params.id;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  const sql = 'UPDATE students SET name = ?, email = ?, age = ?, grade = ? WHERE id = ?';
  
  db.query(sql, [name, email, age, grade, studentId], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ error: 'Email already exists' });
      }
      console.error('Error updating student:', err);
      return res.status(500).json({ error: 'Error updating student' });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({
      success: true,
      message: 'Student updated successfully'
    });
  });
});

// DELETE student
router.delete('/:id', (req, res) => {
  const studentId = req.params.id;
  const sql = 'DELETE FROM students WHERE id = ?';
  
  db.query(sql, [studentId], (err, results) => {
    if (err) {
      console.error('Error deleting student:', err);
      return res.status(500).json({ error: 'Error deleting student' });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    
    res.json({
      success: true,
      message: 'Student deleted successfully'
    });
  });
});

module.exports = router;