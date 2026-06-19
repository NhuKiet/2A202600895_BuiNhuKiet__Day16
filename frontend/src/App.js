import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentDashboard from "@/pages/StudentDashboard";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StudentDashboard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
