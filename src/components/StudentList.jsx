import StudentCard from "./StudentCard";

function StudentList({ students }) {
  return (
    <section>
      <h2>Student List</h2>

      {students.length > 0 ? (
        students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        ))
      ) : (
        <p>No students found.</p>
      )}
    </section>
  );
}

export default StudentList;