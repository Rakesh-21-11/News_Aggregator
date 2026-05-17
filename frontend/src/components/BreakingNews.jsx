import { useEffect, useState } from "react";
import API from "../services/api";

function BreakingNews({ darkMode }) {
  const [headlines, setHeadlines] = useState([]);

  useEffect(() => {
    fetchBreakingNews();
  }, []);

  const fetchBreakingNews = async () => {
    try {
      const response = await API.get("/news/latest/en");
      const topNews = response.data.news.slice(0, 8);
      setHeadlines(topNews.map((item) => item.title));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#7f1d1d" : "#dc2626",
        color: "white",
        padding: "12px",
        overflow: "hidden",
        whiteSpace: "nowrap",
        fontWeight: "bold",
        fontSize: "16px"
      }}
    >
      <marquee behavior="scroll" direction="left" scrollAmount="6">
        🔥 BREAKING NEWS: {headlines.join("   |   ")}
      </marquee>
    </div>
  );
}

export default BreakingNews;