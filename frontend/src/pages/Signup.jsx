import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Signup({ darkMode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signupUser = async () => {
    try {
      await API.post("/auth/signup", {
        name,
        email,
        password
      });

      alert("Signup successful");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: darkMode ? "#0f172a" : "#f8fafc"
      }}
    >
      <div
        style={{
          width: "400px",
          padding: "30px",
          backgroundColor: darkMode ? "#1e293b" : "white",
          color: darkMode ? "white" : "black",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
        }}
      >
        <h2>Signup</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px"
          }}
        />

        <button
          onClick={signupUser}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Signup
        </button>
      </div>
    </div>
  );
}

export default Signup;