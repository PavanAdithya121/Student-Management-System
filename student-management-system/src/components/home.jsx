import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [phone, setPhone] = useState("");
  const [photo, setPhoto] = useState("");

  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || []
  );

  const addStudent = () => {
    if (!name || !email || !course || !phone) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      email,
      course,
      phone,
      photo,
    };

    const updatedStudents = [...students, newStudent];

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    setName("");
    setEmail("");
    setCourse("");
    setPhone("");
    setPhoto("");
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <h2>Add Student</h2>

      <label>Name</label>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>Email</label>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label>Course</label>
      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <label>Phone</label>
      <input
        type="text"
        placeholder="Enter Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <label>Photo</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setPhoto(
            URL.createObjectURL(e.target.files[0])
          )
        }
      />

      <button onClick={addStudent}>
        Add Student
      </button>

      <hr />

      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No Students Added</p>
      ) : (
        students.map((student) => (
          <div
            key={student.id}
            onClick={() =>
              navigate(`/student/${student.id}`)
            }
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px 0",
              cursor: "pointer",
            }}
          >
            <img
              src={student.photo}
              alt={student.name}
              width="80"
              height="80"
            />

            <h3>{student.name}</h3>

            <p>{student.course}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;