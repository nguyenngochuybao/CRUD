import Header from "./Components/Header";
import StudentManagement from "./Components/studentManegement";
function App() {
  return (
    <>
      <Header />
      <div style={{ padding: 10 }} className="management-container">
        <StudentManagement />
      </div>
    </>
  );
}

export default App;
