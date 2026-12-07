
import { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {

  // Store student records
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul",
      age: 22,
      course: "Java"
    },
    {
      id: 2,
      name: "Priya",
      age: 21,
      course: "React"
    }
  ]);

  // Store form input values
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  // Handle form submission
  function handleSubmit(e) {

    e.preventDefault();

    // Check for empty fields
    if (
      name.trim() === "" ||
      age === "" ||
      course === ""
    ) {
      alert("Please enter all student details!");
      return;
    }

    // Create a new student object
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age: age,
      course: course
    };

    // Add new student to the array
    setStudents([...students, newStudent]);

    // Reset form fields
    setName("");
    setAge("");
    setCourse("");
  }

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <p className="subtitle">
        Add students and manage their information.
      </p>

      {/* Student Form */}
      <div className="form-section">

        <h2>Add New Student</h2>

        <form onSubmit={handleSubmit}>

          {/* Student Name */}
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {/* Student Age */}
          <input
            type="number"
            placeholder="Enter age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="1"
            required
          />

          {/* Course Dropdown */}
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="" disabled>
              Select a course
            </option>

            <option value="Java">Java</option>
            <option value="React">React</option>
            <option value="Python">Python</option>

          </select>

          {/* Submit Button */}
          <button type="submit">
            Add Student
          </button>

        </form>

      </div>

      {/* Student List */}
      <div className="student-section">

        <h2>Student List ({students.length})</h2>

        <div className="student-list">

          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              age={student.age}
              course={student.course}
            />
          ))}

        </div>

      </div>

    </div>
  );
}

export default App;
