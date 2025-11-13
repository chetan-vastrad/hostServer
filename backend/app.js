import express from "express"
import dotenv from "dotenv";
dotenv.config();
import connectToDB from "./config/db.js";
import cors from "cors";
connectToDB();

const app = express();
const PORT = process.env.PORT || 8000;
const HOST = process.env.HOST || "localhost";

// ✅ CORS setup (dev vs prod)
const corsOptions = {
  origin: [
    // "https://ecom-1-dhs7.onrender.com", // local frontend
    process.env.FRONTEND_URL || "http://localhost:5173/",
     // production frontend
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));

// ✅ JSON body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.listen(PORT, () => {
  console.log(`🚀 Server running on http://${HOST}:${PORT}`);
});
