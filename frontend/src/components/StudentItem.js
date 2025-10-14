import React from 'react';

const StudentItem = ({ student, onEdit, onDelete }) => {
  const getGradeBadgeClass = (grade) => {
    switch (grade) {
      case 'A': return 'bg-success';
      case 'B': return 'bg-primary';
      case 'C': return 'bg-warning';
      case 'D': return 'bg-orange';
      case 'F': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  return (
    <tr>
      <td><strong>#{student.id}</strong></td>
      <td>{student.name}</td>
      <td>{student.email}</td>
      <td>{student.age || 'N/A'}</td>
      <td>
        {student.grade ? (
          <span className={`badge ${getGradeBadgeClass(student.grade)}`}>
            {student.grade}
          </span>
        ) : (
          'N/A'
        )}
      </td>
      <td>
        <div className="btn-group" role="group">
          <button 
            className="btn btn-outline-primary btn-sm"
            onClick={() => onEdit(student)}
          >
            Edit
          </button>
          <button 
            className="btn btn-outline-danger btn-sm"
            onClick={() => onDelete(student.id)}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default StudentItem;