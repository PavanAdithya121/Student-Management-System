import { useState } from "react";
function StudentForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [phone, setPhone] = useState("");
  const [photo, setPhoto] = useState("");
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showImage, setShowImage] = useState(false);

  const addStudents = () => {
    const newStudents = {
      id: Date.now(),
      name,
      email,
      course,
      phone,
      photo,
    };
    setStudents([...students, newStudents]);

    setName("");
    setEmail("");
    setCourse("");
    setPhone("");
    setPhoto("");
  };

  return (
    <div className="container">
      <h2>Add Student </h2>
      <label>Name</label>
      <input
        type="text"
        required
        placeholder="Enter Your Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <label>Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="Enter Your EmailId"
      />
      <label>Course</label>
      <input
        type="text"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        required
        placeholder="Enter Your Course"
      />
      <label>Phone</label>
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        placeholder="Enter Your Contact Number"
      />
      <label>Photo</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setPhoto(URL.createObjectURL(e.target.files[0]))}
      />

      <button onClick={addStudents}>Add Student</button>
      <hr />
      {/* <h3>Preview</h3>
      <p>Name : {name}</p>
      <p>Email : {email}</p>
      <p>Course : {course}</p>
      <p>Phone : {phone}</p> */}
      <h2>Student List</h2>

      {students.map((student) => (
        <div
          key={student.id}
          onClick={() => setSelectedStudent(student)}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          <img src={student.photo} alt="" width="80" height="80" />

          <h3>{student.name}</h3>
          <p>{student.course}</p>
        </div>
      ))}
      {selectedStudent && (
        <div style={{ marginTop: "20px" }}>
          <h2>Student Details</h2>

          <img
            src={selectedStudent.photo}
            alt=""
            width="150"
            onClick={() => setShowImage(true)}
            style={{ cursor: "pointer" }}
          />

          <p>Name: {selectedStudent.name}</p>
          <p>Email: {selectedStudent.email}</p>
          <p>Course: {selectedStudent.course}</p>
          <p>Phone: {selectedStudent.phone}</p>
        </div>
      )}
      {showImage && (
        <div className="modal">
          <span className="close" onClick={() => setShowImage(false)}>
            ✖
          </span>

          <img src={selectedStudent.photo} alt="" className="full-image" />
        </div>
      )}
    </div>
  );
}

export default StudentForm;
