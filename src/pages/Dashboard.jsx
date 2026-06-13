import { useState, useEffect } from "react";

function Dashboard() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);

  // Load Data

  useEffect(() => {

    const data =
      JSON.parse(
        localStorage.getItem("students")
      ) || [];

    setStudents(data);

  }, []);

  // Save Data

  useEffect(() => {

    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

  }, [students]);

  // Add Student

  const addStudent = () => {

    if (!name || !course) {
      return alert("Fill all fields");
    }

    const newStudent = {
      id: Date.now(),
      name,
      course
    };

    setStudents([
      ...students,
      newStudent
    ]);

    setName("");
    setCourse("");
  };

  // Delete Student

  const deleteStudent = (id) => {

    const filtered =
      students.filter(
        (student) =>
          student.id !== id
      );

    setStudents(filtered);
  };

  // Edit Button

  const editStudent = (student) => {

    setName(student.name);
    setCourse(student.course);

    setEditId(student.id);
  };

  // Update Student

  const updateStudent = () => {

    const updated =
      students.map((student) =>
        student.id === editId
          ? {
              ...student,
              name,
              course
            }
          : student
      );

    setStudents(updated);

    setName("");
    setCourse("");

    setEditId(null);
  };

  // Search

  const filteredStudents =
    students.filter((student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div>

      <h1>Student Dashboard</h1>

      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) =>
          setCourse(e.target.value)
        }
      />

      {
        editId ? (
          <button onClick={updateStudent}>
            Update
          </button>
        ) : (
          <button onClick={addStudent}>
            Add Student
          </button>
        )
      }

      <br /><br />

      <input
        type="text"
        placeholder="Search Student"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <hr />

      {
        filteredStudents.map(
          (student) => (

            <div
              key={student.id}
            >
              <h3>
                {student.name}
              </h3>

              <p>
                {student.course}
              </p>

              <button
                onClick={() =>
                  editStudent(student)
                }
              >
                Edit
              </button>

              <button
                onClick={() =>
                  deleteStudent(
                    student.id
                  )
                }
              >
                Delete
              </button>

              <hr />
            </div>

          )
        )
      }

    </div>
  );
}

export default Dashboard;