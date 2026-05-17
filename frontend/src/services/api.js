import axios from "axios";

const API = axios.create({
  baseURL: "https://candidate-shortlisting-backend-3bhk.onrender.com"
});

export default API;