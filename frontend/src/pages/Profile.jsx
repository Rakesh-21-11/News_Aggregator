import { useEffect, useState } from "react";
import API from "../services/api";

function Profile({ darkMode }) {
  const [userData, setUserData] = useState(null);
  const [bookmarkCount, setBookmarkCount] = useState(0);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    try {
      const profileResponse = await API.get(`/users/${user.id}`);
      const bookmarkResponse = await API.get(`/bookmarks/${user.id}`);

      setUserData(profileResponse.data);
      setBookmarkCount(bookmarkResponse.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (!userData) {
    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "100px",
          color: darkMode ? "white" : "black"
        }}
      >
        Loading profile...
      </h2>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#0f172a" : "#f8fafc",
        padding: "40px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          backgroundColor: darkMode ? "#1e293b" : "white",
          borderRadius: "25px",
          padding: "40px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >
          <div
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              backgroundColor: "#2563eb",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "50px",
              color: "white",
              margin: "0 auto 20px"
            }}
          >
            👤
          </div>

          <h1
            style={{
              color: darkMode ? "white" : "#111827",
              marginBottom: "10px"
            }}
          >
            {userData.name}
          </h1>

          <p
            style={{
              color: darkMode ? "#cbd5e1" : "#64748b",
              fontSize: "18px"
            }}
          >
            {userData.email}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginTop: "30px"
          }}
        >
          <div
            style={{
              backgroundColor: darkMode ? "#334155" : "#eff6ff",
              padding: "20px",
              borderRadius: "15px"
            }}
          >
            <h3>User ID</h3>
            <p>{userData.id}</p>
          </div>

          <div
            style={{
              backgroundColor: darkMode ? "#334155" : "#f0fdf4",
              padding: "20px",
              borderRadius: "15px"
            }}
          >
            <h3>Total Bookmarks</h3>
            <p>{bookmarkCount}</p>
          </div>

          <div
            style={{
              backgroundColor: darkMode ? "#334155" : "#fefce8",
              padding: "20px",
              borderRadius: "15px",
              gridColumn: "span 2"
            }}
          >
            <h3>Joined Date</h3>
            <p>{new Date(userData.created_at).toLocaleString()}</p>
          </div>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "35px"
          }}
        >
          <button
            onClick={logout}
            style={{
              padding: "14px 30px",
              backgroundColor: "#dc2626",
              color: "white",
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold"
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;