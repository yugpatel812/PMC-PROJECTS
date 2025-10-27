import "reflect-metadata";
import { DataSource } from "typeorm";
import { Expense } from "../entities/expense.entity.js";

import dotenv from "dotenv";
dotenv.config();

// Database connection configuration
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
  username: process.env.DB_USER || "postgres",
  password: String(process.env.DB_PASS) || "password",
  database: process.env.DB_NAME || "",
  synchronize: true, // Auto-create tables 
  logging: false,
  entities: [Expense], //Entities to be loaded
});
