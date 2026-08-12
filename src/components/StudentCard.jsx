function StudentCard({ student }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px 0",
        borderRadius: "8px"
      }}
    >
      <h3>{student.name}</h3>

      <p>
        <strong>Course:</strong> {student.course}
      </p>

      <p>
        <strong>Marks:</strong> {student.marks}
      </p>

      {student.marks >= 80 ? (
        <p style={{ color: "green" }}>
          Excellent Performance
        </p>
      ) : (
        <p style={{ color: "orange" }}>
          Needs Improvement
        </p>
      )}
    </div>
  );
}

export default StudentCard;