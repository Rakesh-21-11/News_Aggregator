import { useEffect, useState } from "react";
import API from "../services/api";
import NewsCard from "../components/NewsCard";

function Category({ darkMode }) {
  const [news, setNews] = useState([]);
  const [language, setLanguage] = useState("te");
  const [selectedCategory, setSelectedCategory] = useState("sports");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategoryNews(selectedCategory, language);
  }, [selectedCategory, language]);

  const fetchCategoryNews = async (category, lang) => {
    try {
      setLoading(true);

      const response = await API.get(
        `/news/category/${category}/${lang}`
      );

      setNews(response.data.news || []);
    } catch (error) {
      console.log(error);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  const buttonStyle = {
    padding: "12px 18px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: darkMode ? "#334155" : "#0f172a",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold"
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
        <h1>📂 News Categories</h1>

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
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "30px"
        }}
      >
        <button style={buttonStyle} onClick={() => setSelectedCategory("sports")}>Sports</button>
        <button style={buttonStyle} onClick={() => setSelectedCategory("business")}>Business</button>
        <button style={buttonStyle} onClick={() => setSelectedCategory("technology")}>Technology</button>
        <button style={buttonStyle} onClick={() => setSelectedCategory("entertainment")}>Entertainment</button>
        <button style={buttonStyle} onClick={() => setSelectedCategory("health")}>Health</button>
      </div>

      {loading ? (
        <h2>Loading...</h2>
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

export default Category;