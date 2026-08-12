import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";

function App() {
  const students = [
    {
      id: 1,
      name: "Pratistha Gupta",
      course: "B.Tech CSE",
      marks: 85
    },
    {
      id: 2,
      name: "Rahul Sharma",
      course: "B.Tech CSE",
      marks: 78
    },
    {
      id: 3,
      name: "Ananya Singh",
      course: "B.Tech CSE",
      marks: 92
    }
  ];

  // Conditional rendering
  const showStudents = true;

  return (
    <div>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <main style={{ padding: "20px", flex: 1 }}>
          <h2>Academic Dashboard</h2>

          <p>Welcome to the student academic dashboard.</p>

          {showStudents ? (
            <StudentList students={students} />
          ) : (
            <p>No student data available.</p>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;