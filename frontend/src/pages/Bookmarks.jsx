import { useEffect, useState } from "react";
import API from "../services/api";
import NewsCard from "../components/NewsCard";

function Bookmarks({ darkMode }) {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    try {
      const response = await API.get(`/bookmarks/${user.id}`);
      setBookmarks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const removeBookmark = async (id) => {
    try {
      await API.delete(`/bookmarks/${id}`);

      setBookmarks(
        bookmarks.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#0f172a" : "#f8fafc",
        color: darkMode ? "white" : "black",
        padding: "20px"
      }}
    >
      <div
        style={{
          backgroundColor: darkMode ? "#1e293b" : "#1e3a8a",
          color: "white",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "30px"
        }}
      >
        <h1>📌 Bookmarked News</h1>
      </div>

      {bookmarks.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>No bookmarks yet</h2>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center"
          }}
        >
          {bookmarks.map((item) => (
            <NewsCard
              key={item._id}
              article={item}
              isBookmarkPage={true}
              onRemove={removeBookmark}
              darkMode={darkMode}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookmarks;