const express = require("express");
const router = express.Router();
const axios = require("axios");
const Parser = require("rss-parser");

const parser = new Parser();

const teluguFeeds = {
  latest: "https://tv9telugu.com/feed",
  sports: "https://tv9telugu.com/sports/feed",
  business: "https://tv9telugu.com/business/feed",
  technology: "https://tv9telugu.com/technology/feed",
  entertainment: "https://tv9telugu.com/entertainment/feed",
  health: "https://tv9telugu.com/health/feed",
  politics: "https://tv9telugu.com/national/feed"
};

async function getTeluguNews(feedUrl) {
  const feed = await parser.parseURL(feedUrl);

  return Promise.all(
    feed.items.slice(0, 20).map(async (item) => {
      let image = null;

      try {
        const articlePage = await axios.get(item.link);

        const imageMatch = articlePage.data.match(
          /property="og:image"\s+content="([^"]+)"/
        );

        if (imageMatch) {
          image = imageMatch[1];
        }
      } catch {}

      return {
        title: item.title || "No title",
        description: item.contentSnippet || "No description available",
        url: item.link,
        image
      };
    })
  );
}

function formatNews(items) {
  return (items || []).map((item) => ({
    title: item.title || "No title",
    description: item.description || "No description available",
    url: item.link,
    image: item.image_url
  }));
}

// Latest News
router.get("/latest/:lang", async (req, res) => {
  try {
    const lang = req.params.lang;

    if (lang === "te") {
      const news = await getTeluguNews(teluguFeeds.latest);
      return res.json({ news });
    }

    const response = await axios.get(
      `https://newsdata.io/api/1/latest?apikey=${process.env.NEWSDATA_API_KEY}&language=${lang}&country=in`
    );

    return res.json({
      news: formatNews(response.data.results)
    });

  } catch (error) {
    console.log(error.response?.data || error.message);

    return res.status(500).json({
      message: "Error fetching latest news"
    });
  }
});

// Category News
router.get("/category/:type/:lang", async (req, res) => {
  try {
    const category = req.params.type;
    const lang = req.params.lang;

    if (lang === "te") {
      const news = await getTeluguNews(
        teluguFeeds[category] || teluguFeeds.latest
      );

      return res.json({ news });
    }

    const response = await axios.get(
      `https://newsdata.io/api/1/news?apikey=${process.env.NEWSDATA_API_KEY}&language=${lang}&country=in&category=${category}`
    );

    return res.json({
      news: formatNews(response.data.results)
    });

  } catch (error) {
    console.log(error.response?.data || error.message);

    return res.status(500).json({
      message: "Error fetching category news"
    });
  }
});

// Search News
router.get("/search/:lang/:keyword", async (req, res) => {
  try {
    const lang = req.params.lang;
    const keyword = req.params.keyword.trim().toLowerCase();

    if (lang === "te") {
      if (keyword === "cricket" || keyword === "sports") {
        const news = await getTeluguNews(teluguFeeds.sports);
        return res.json({ news });
      }

      if (keyword === "business") {
        const news = await getTeluguNews(teluguFeeds.business);
        return res.json({ news });
      }

      if (keyword === "technology") {
        const news = await getTeluguNews(teluguFeeds.technology);
        return res.json({ news });
      }

      if (keyword === "health") {
        const news = await getTeluguNews(teluguFeeds.health);
        return res.json({ news });
      }

      if (keyword === "cinema" || keyword === "entertainment") {
        const news = await getTeluguNews(teluguFeeds.entertainment);
        return res.json({ news });
      }

      if (keyword === "politics") {
        const news = await getTeluguNews("https://tv9telugu.com/andhra-pradesh/feed");
        return res.json({ news });
      }

      const feed = await parser.parseURL(teluguFeeds.latest);

      const filteredItems = feed.items.filter((item) => {
        const title = item.title || "";
        const desc = item.contentSnippet || "";

        return (
          title.includes(keyword) ||
          desc.includes(keyword)
        );
      });

      const news = await Promise.all(
        filteredItems.slice(0, 20).map(async (item) => {
          let image = null;

          try {
            const articlePage = await axios.get(item.link);

            const imageMatch = articlePage.data.match(
              /property="og:image"\s+content="([^"]+)"/
            );

            if (imageMatch) {
              image = imageMatch[1];
            }
          } catch {}

          return {
            title: item.title || "No title",
            description: item.contentSnippet || "No description available",
            url: item.link,
            image
          };
        })
      );

      return res.json({ news });
    }

    const response = await axios.get(
      `https://newsdata.io/api/1/news?apikey=${process.env.NEWSDATA_API_KEY}&language=${lang}&q=${keyword}`
    );

    return res.json({
      news: formatNews(response.data.results)
    });

  } catch (error) {
    console.log(error.response?.data || error.message);

    return res.status(500).json({
      message: "Error searching news"
    });
  }
});

module.exports = router;