
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = `${import.meta.env.VITE_API_URL}/api/students`;

function App() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);
  const [editMode, setEditMode] = useState(false);

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API);
      setStudents(response.data);
    } catch (error) {
      alert("Error fetching students");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add or Update Student
  const saveStudent = async (e) => {
    e.preventDefault();

    try {
      if (editMode) {
        await axios.put(`${API}/${id}`, {
          id: Number(id),
          name: name
        });

        alert("Student updated successfully!");
      } else {
        await axios.post(API, {
          id: Number(id),
          name: name
        });

        alert("Student added successfully!");
      }

      setId("");
      setName("");
      setEditMode(false);

      fetchStudents();

    } catch (error) {
      alert("Operation failed!");
    }
  };

  // Select student for editing
  const editStudent = (student) => {
    setId(student.id.toString());
    setName(student.name);
    setEditMode(true);
  };

  // Delete student
  const deleteStudent = async (studentId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/${studentId}`);
      alert("Student deleted successfully!");
      fetchStudents();
    } catch (error) {
      alert("Error deleting student");
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setId("");
    setName("");
    setEditMode(false);
  };

  return (
    <div className="container">

      <h1>StudentHub</h1>

      <h3>{editMode ? "Update Student" : "Add Student"}</h3>

      <form onSubmit={saveStudent}>

        <input
          type="number"
          placeholder="Student ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
          disabled={editMode}
        />

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button type="submit">
          {editMode ? "Update Student" : "Add Student"}
        </button>

        {editMode && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}

      </form>

      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        students.map((student) => (
          <div className="student" key={student.id}>

            <p>ID: {student.id}</p>
            <p>Name: {student.name}</p>

            <button
              className="edit-btn"
              onClick={() => editStudent(student)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteStudent(student.id)}
            >
              Delete
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default App;
