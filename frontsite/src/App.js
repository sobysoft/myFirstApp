import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';

const API_URL = 'http://localhost:5000/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      if (response.data.success) {
        setStudents(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
      setError('Failed to load students. Make sure the backend is running.');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add new student
  const addStudent = async (student) => {
    try {
      const response = await axios.post(API_URL, student);
      if (response.data.success) {
        await fetchStudents();
        setShowForm(false);
        setError('');
      }
    } catch (error) {
      console.error('Error adding student:', error);
      setError(error.response?.data?.error || 'Error adding student');
    }
  };

  // Update student
  const updateStudent = async (student) => {
    try {
      const response = await axios.put(`${API_URL}/${editingStudent.id}`, student);
      if (response.data.success) {
        await fetchStudents();
        setEditingStudent(null);
        setShowForm(false);
        setError('');
      }
    } catch (error) {
      console.error('Error updating student:', error);
      setError(error.response?.data?.error || 'Error updating student');
    }
  };

  // Delete student
  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const response = await axios.delete(`${API_URL}/${id}`);
        if (response.data.success) {
          await fetchStudents();
          setError('');
        }
      } catch (error) {
        console.error('Error deleting student:', error);
        setError(error.response?.data?.error || 'Error deleting student');
      }
    }
  };

  // Start editing student
  const startEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
    setError('');
  };

  // Cancel form
  const cancelForm = () => {
    setEditingStudent(null);
    setShowForm(false);
    setError('');
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1 className="text-center mb-4 text-primary">Student Management System</h1>
          
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button 
                type="button" 
                className="btn-close" 
                onClick={() => setError('')}
              ></button>
            </div>
          )}

          {!showForm ? (
            <div>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Students List</h2>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowForm(true)}
                >
                  Add New Student
                </button>
              </div>
              
              <StudentList 
                students={students} 
                onEdit={startEdit}
                onDelete={deleteStudent}
              />
            </div>
          ) : (
            <StudentForm 
              student={editingStudent}
              onSubmit={editingStudent ? updateStudent : addStudent}
              onCancel={cancelForm}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
