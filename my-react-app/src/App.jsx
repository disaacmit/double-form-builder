import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Builder from "./pages/Builder";
import Preview from "./pages/Preview";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Builder />} />
        <Route path="/preview" element={<Preview />} />
      </Routes>
    </Router>
  );
}
