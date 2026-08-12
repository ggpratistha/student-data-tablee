function Sidebar() {
  return (
    <aside
      style={{
        width: "200px",
        minHeight: "400px",
        backgroundColor: "#f1f5f9",
        padding: "20px"
      }}
    >
      <h3>Menu</h3>

      <ul>
        <li>Dashboard</li>
        <li>Students</li>
        <li>Courses</li>
        <li>Attendance</li>
        <li>Results</li>
      </ul>
    </aside>
  );
}

export default Sidebar;