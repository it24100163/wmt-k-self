import React, { useEffect, useState } from "react";
import { getStudents } from "./api";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      const res = await getStudents();
      setStudents(res.data);
      setError(""); // ✅ IMPORTANT (clear error)
    } catch (err) {
      console.log(err);
      setError("Backend connect වෙන්නේ නැහැ ❌");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div style={{ maxWidth: "700px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1>Student Manager</h1>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <StudentForm onStudentAdded={fetchStudents} />
      <StudentList students={students} onRefresh={fetchStudents} />
    </div>
  );
}

export default App;