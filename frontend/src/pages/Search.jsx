import { useState } from "react";
import API from "../services/api";
import NewsCard from "../components/NewsCard";

function Search({ darkMode }) {
  const [keyword, setKeyword] = useState("");
  const [language, setLanguage] = useState("te");
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchNews = async () => {
    if (!keyword.trim()) return;

    try {
      setLoading(true);

      const response = await API.get(
        `/news/search/${language}/${keyword}`
      );

      setNews(response.data.news || []);
    } catch (error) {
      console.log(error);
      setNews([]);
    } finally {
      setLoading(false);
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
          marginBottom: "25px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <h1>🔎 Search News</h1>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px"
          }}
        >
          <option value="te">Telugu</option>
          <option value="hi">Hindi</option>
          <option value="en">English</option>
          <option value="ta">Tamil</option>
        </select>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "30px"
        }}
      >
        <input
          type="text"
          placeholder="Search news..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{
            flex: 1,
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            backgroundColor: darkMode ? "#334155" : "white",
            color: darkMode ? "white" : "black"
          }}
        />

        <button
          onClick={searchNews}
          style={{
            padding: "14px 30px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px"
          }}
        >
          Search
        </button>
      </div>

      {loading ? (
        <h2 style={{ textAlign: "center" }}>Searching...</h2>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center"
          }}
        >
          {news.map((item, index) => (
            <NewsCard
              key={index}
              article={item}
              darkMode={darkMode}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Search;