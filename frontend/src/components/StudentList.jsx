import { deleteStudent } from '../api';
import React from "react";

export default function StudentList({ students, onRefresh }) {
  const handleDelete = async (id) => {
    await deleteStudent(id);
    onRefresh();
  };

  return (
    <div>
      <h2>Students</h2>

      {students.map((student) => (
        <div
          key={student._id}
          style={{
            border: '1px solid #ccc',
            padding: '1rem',
            marginBottom: '1rem'
          }}
        >
          <h3>{student.name}</h3>
          <p>Email: {student.email}</p>
          <p><strong>Course: {student.course}</strong></p>

          <button onClick={() => handleDelete(student._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}