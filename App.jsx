import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Checker from "./Checker";
import Result from "./Result";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">

        {/* Navbar */}
        <nav className="navbar">
          <h2 className="logo">🩺 MediTrack</h2>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/check">Checker</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>
        </nav>

        {/* Main Content */}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/check" element={<Checker />} />
            <Route path="/result" element={<Result />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer className="footer">
          <p>© 2026 MediTrack | Smart Symptom Analyzer</p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;