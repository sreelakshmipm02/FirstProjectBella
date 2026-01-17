import express from "express";
import path from "path";
import session from "express-session";
import MongoStore from "connect-mongo";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
// Load env
dotenv.config();

// Fix __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();

// Connect to MongoDB
connectDB(process.env.MONGO_URI);

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Session setup
app.use(
  session({
    secret: process.env.SESSION_SECRET || "bella_secret_key",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions"
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
  })
);

//routes
app.use("/",userRoutes);
// 404 handler
app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

export default app;
