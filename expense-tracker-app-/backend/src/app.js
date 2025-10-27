import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppDataSource } from "./config/data-source.js";
import expenseRoutes from "./routes/expense.routes.js";
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();

//cors configuration
app.use(cors({ origin: "http://localhost:4200",  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], },));
app.use(express.json());

// Routes for /api/expenses
app.use("/api/expenses", expenseRoutes);

// Error handler Middleware
app.use(errorHandler);

// Initialize DB connection
AppDataSource.initialize()
  .then(() => console.log("Database connected !!"))
  .catch((err) => console.error("Database connection error:", err));

export default app;
