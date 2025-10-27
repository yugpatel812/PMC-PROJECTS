import { Router } from "express";
import validateExpense from "../middlewares/validateExpense.js"; // NEW: Import middleware

// Importing controller functions
import {
  createExpense,
  getAllExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
  filterExpenses,
  monthlyTotal,
} from "../controllers/expense.controller.js";

const router = Router();

// Defining routes and link to controller functions
// Apply validation middleware to POST and PUT routes
router.post("/", validateExpense, createExpense); // ADDED: validateExpense
router.get("/", getAllExpenses);
router.get("/filter", filterExpenses);
router.get("/monthly-total", monthlyTotal);
router.get("/:id", getExpenseById);
router.put("/:id", validateExpense, updateExpense); // ADDED: validateExpense
router.delete("/:id", deleteExpense);

export default router;