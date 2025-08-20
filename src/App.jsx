import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./Welcome";
import MotorizadosPage from "./page/MotorizadosPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/motorizados" element={<MotorizadosPage />} />
      </Routes>
    </Router>
  );
}
