import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentDashboard from "@/pages/StudentDashboard";
import ActivityDetail from "@/pages/ActivityDetail";
import Chat from "@/pages/Chat";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StudentDashboard />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
          <Route path="/activity/:id/scenario/:scenarioId" element={<Chat />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
