import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import NewsCard from "../components/NewsCard";

function Home({ darkMode }) {
  const [news, setNews] = useState([]);
  const [language, setLanguage] = useState("te");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user) {
      fetchNews(language);
    }
  }, [language]);

  const fetchNews = async (lang) => {
    try {
      setLoading(true);

      const response = await API.get(`/news/latest/${lang}`);

      setNews(response.data.news || []);
    } catch (error) {
      console.log(error);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: darkMode ? "#0f172a" : "#f8fafc",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px"
        }}
      >
        <div
          style={{
            maxWidth: "1000px",
            width: "100%",
            textAlign: "center",
            backgroundColor: darkMode ? "#1e293b" : "white",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c"
            alt="news"
            style={{
              width: "100%",
              height: "350px",
              objectFit: "cover",
              borderRadius: "20px"
            }}
          />

          <h1
            style={{
              marginTop: "25px",
              fontSize: "42px"
            }}
          >
            📰 News Aggregator
          </h1>

          <p
            style={{
              fontSize: "20px",
              marginBottom: "30px",
              color: darkMode ? "#cbd5e1" : "#555"
            }}
          >
            Read latest multilingual news anytime.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px"
            }}
          >
            <Link
              to="/login"
              style={{
                padding: "14px 30px",
                backgroundColor: "#2563eb",
                color: "white",
                textDecoration: "none",
                borderRadius: "10px",
                fontWeight: "bold"
              }}
            >
              Login
            </Link>

            <Link
              to="/signup"
              style={{
                padding: "14px 30px",
                backgroundColor: "#16a34a",
                color: "white",
                textDecoration: "none",
                borderRadius: "10px",
                fontWeight: "bold"
              }}
            >
              Signup
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
        <h1>📰 News Aggregator</h1>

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

      <button
        onClick={() => fetchNews(language)}
        style={{
          padding: "12px 20px",
          backgroundColor: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          marginBottom: "30px"
        }}
      >
        Refresh News
      </button>

      {loading ? (
        <h2 style={{ textAlign: "center" }}>Loading news...</h2>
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

export default Home;