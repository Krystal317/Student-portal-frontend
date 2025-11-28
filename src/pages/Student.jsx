import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";

function Student() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  // Dummy list of courses
  const courses = [
    { id: 1, name: "Mathematics 101", lecturer: "Dr. Adewale" },
    { id: 2, name: "Physics 102", lecturer: "Prof. Musa" },
    { id: 3, name: "Computer Science 103", lecturer: "Dr. Okafor" },
    { id: 4, name: "English 104", lecturer: "Mrs. Johnson" },
  ];

  // Logout handler
  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/login"; // redirect to login page
  };

  return (
    <div style={styles.container}>
      <h2>🎓 Student Dashboard</h2>

      {user ? (
        <div style={styles.userInfo}>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
        </div>
      ) : (
        <p>Loading student information...</p>
      )}

      <h3>📚 Your Courses</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Course Title</th>
            <th>Lecturer</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>{course.name}</td>
              <td>{course.lecturer}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleLogout} style={styles.logoutBtn}>
        Logout
      </button>
    </div>
  );
}

// Inline CSS for simple UI
const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    textAlign: "center",
    backgroundColor: "#f7f9fc",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  userInfo: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px",
    border: "1px solid #ddd",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    borderRadius: "8px",
    overflow: "hidden",
  },
  logoutBtn: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#e74c3c",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

// Add border styling to table rows
styles.table['td, th'] = {
  border: "1px solid #ddd",
  padding: "8px",
};

export default Student;
