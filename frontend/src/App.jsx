import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import BreakingNews from "./components/BreakingNews";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Search from "./pages/Search";
import Bookmarks from "./pages/Bookmarks";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  return user ? children : <Navigate to="/login" />;
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div
        style={{
          backgroundColor: darkMode ? "#0f172a" : "#f8fafc",
          minHeight: "100vh",
          color: darkMode ? "white" : "black"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#0f172a",
            padding: "10px 20px"
          }}
        >
          <Navbar />

          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              padding: "10px 18px",
              backgroundColor: darkMode ? "#f59e0b" : "#1e293b",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <BreakingNews darkMode={darkMode} />

        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} />} />
          <Route path="/category" element={<Category darkMode={darkMode} />} />
          <Route path="/search" element={<Search darkMode={darkMode} />} />
          <Route path="/login" element={<Login darkMode={darkMode} />} />
          <Route path="/signup" element={<Signup darkMode={darkMode} />} />

          <Route
            path="/bookmarks"
            element={
              <ProtectedRoute>
                <Bookmarks darkMode={darkMode} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile darkMode={darkMode} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;