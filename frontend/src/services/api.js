import axios from "axios";

const API = axios.create({
  baseURL: "https://news-aggregator-backend-cctu.onrender.com/api",
});

export default API;