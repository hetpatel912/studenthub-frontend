import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API =
  `${import.meta.env.VITE_API_URL}/api/students`;

function App() {

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const response = await axios.get(API);
    setStudents(response.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async (e) => {
    e.preventDefault();

    await axios.post(API, {
      id: Number(id),
      name: name
    });

    setId("");
    setName("");

    fetchStudents();
  };

  return (
    <div className="container">

      <h1>StudentHub</h1>
      <h3>Add Student</h3>

      <form onSubmit={addStudent}>

        <input
          type="number"
          placeholder="Student ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button type="submit">
          Add Student
        </button>

      </form>

      <h2>Student List</h2>

      {students.map((student) => (
        <div className="student" key={student.id}>
          <p>ID: {student.id}</p>
          <p>Name: {student.name}</p>
        </div>
      ))}

    </div>
  );
}

export default App;