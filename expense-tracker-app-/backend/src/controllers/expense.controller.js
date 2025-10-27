import { ExpenseService } from "../services/expense.service.js";

const expenseService = new ExpenseService();

 const createExpense = async (req, res, next) => {
  try {
    const expense = await expenseService.createExpense(req.body);
    res.status(201).json(expense);
  } catch (error) {
    next(error);
  }
};

 const getAllExpenses = async (req, res, next) => {
  try {
    const expenses = await expenseService.getAllExpenses();
    res.json(expenses);
  } catch (error) {
    next(error);
  }
};

 const getExpenseById = async (req, res, next) => {
  try {
    const expense = await expenseService.getExpenseById(Number(req.params.id));
    if (!expense) return res.status(404).json({ message: "Expense not found" });
    res.json(expense);
  } catch (error) {
    next(error);
  }
};

 const updateExpense = async (req, res, next) => {
  try {
    const updated = await expenseService.updateExpense(
      Number(req.params.id),
      req.body
    );
    if (!updated) return res.status(404).json({ message: "Expense not found" });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

 const deleteExpense = async (req, res, next) => {
  try {
    const deleted = await expenseService.deleteExpense(Number(req.params.id));
    if (!deleted) return res.status(404).json({ message: "Expense not found" });
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    next(error);
  }
};

 const filterExpenses = async (req, res, next) => {
  try {
    const { category, startDate, endDate } = req.query;
    const expenses = await expenseService.filterExpenses(
      category,
      startDate,
      endDate
    );
    res.json(expenses);
  } catch (error) {
    next(error);
  }
};

 const monthlyTotal = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const total = await expenseService.calculateMonthlyTotal(
      Number(month),
      Number(year)
    );
    res.json({ total });
  } catch (error) {
    next(error);
  }
};

export {
  createExpense,
  getAllExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
  filterExpenses,
  monthlyTotal,
};