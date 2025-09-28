import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PatientListPage from "./pages/PatientListPage";
import PatientDetailPage from "./pages/PatientDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PatientListPage />} />
        <Route path="/patients/:id" element={<PatientDetailPage />} />
      </Routes>
    </Router>
  );
}

export default App;
