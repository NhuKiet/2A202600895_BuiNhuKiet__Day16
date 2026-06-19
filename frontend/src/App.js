import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentDashboard from "@/pages/StudentDashboard";
import ActivityDetail from "@/pages/ActivityDetail";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StudentDashboard />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
