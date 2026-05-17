import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  useEffect(() => {
    const checkUser = () => {
      setUser(JSON.parse(localStorage.getItem("user")));
    };

    checkUser();

    const interval = setInterval(checkUser, 500);

    return () => clearInterval(interval);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <nav
      style={{
        backgroundColor: "#111827",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%"
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center"
        }}
      >
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none" }}
        >
          Home
        </Link>

        <Link
          to="/category"
          style={{ color: "white", textDecoration: "none" }}
        >
          Category
        </Link>

        <Link
          to="/search"
          style={{ color: "white", textDecoration: "none" }}
        >
          Search
        </Link>

        {user && (
          <Link
            to="/bookmarks"
            style={{ color: "white", textDecoration: "none" }}
          >
            Bookmarks
          </Link>
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center"
        }}
      >
        {user && (
          <>
            <Link
              to="/profile"
              style={{
                color: "#60a5fa",
                textDecoration: "none",
                fontWeight: "bold"
              }}
            >
              Profile
            </Link>

            <button
              onClick={logout}
              style={{
                backgroundColor: "#dc2626",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;