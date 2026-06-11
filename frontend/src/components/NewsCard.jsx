import API from "../services/api";

function NewsCard({ article, isBookmarkPage, onRemove, darkMode }) {
  const imageUrl = article.image || "";

  const saveBookmark = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      window.location.href = "/login";
      return;
    }

    try {
      await API.post("/bookmarks/add", {
        user_id: user.id,
        title: article.title,
        description: article.description,
        url: article.url,
        image: article.image
      });

      console.log("Bookmark saved");
    } catch (error) {
      console.log("Bookmark save failed", error);
    }
  };

  return (
    <div
      style={{
        width: "320px",
        backgroundColor: darkMode ? "#1e293b" : "white",
        color: darkMode ? "white" : "black",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 6px 18px rgba(0,0,0,0.15)"
      }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt="news"
          onError={(e) => {
            e.target.style.display = "none";
          }}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "cover"
          }}
        />
      )}

      <div style={{ padding: "18px" }}>
        <h3>{article.title}</h3>

        <p
          style={{
            color: darkMode ? "#cbd5e1" : "#666",
            height: "90px",
            overflow: "hidden"
          }}
        >
          {article.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "10px"
          }}
        >
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "10px 16px",
              backgroundColor: "#2563eb",
              color: "white",
              textDecoration: "none",
              borderRadius: "8px"
            }}
          >
            Read More
          </a>

          {isBookmarkPage ? (
            <button
              onClick={() => onRemove(article._id)}
              style={{
                padding: "10px 16px",
                backgroundColor: "#dc2626",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Remove
            </button>
          ) : (
            <button
              onClick={saveBookmark}
              style={{
                padding: "10px 16px",
                backgroundColor: "#f59e0b",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Bookmark
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewsCard;