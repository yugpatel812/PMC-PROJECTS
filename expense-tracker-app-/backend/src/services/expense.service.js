import { AppDataSource } from "../config/data-source.js";

export class ExpenseService {
  // Initialize repository
  constructor() {
    this.repo = AppDataSource.getRepository("Expense");
  }

  async createExpense(data) {
    const expense = this.repo.create(data);
    return await this.repo.save(expense);
  }

  async getAllExpenses() {
    return await this.repo.find();
  }

  async getExpenseById(id) {
    return await this.repo.findOneBy({ id });
  }

  async updateExpense(id, data) {
    const expense = await this.getExpenseById(id);
    if (!expense) return null;
    Object.assign(expense, data);// Merge new data
    return await this.repo.save(expense);
  }

  async deleteExpense(id) {
    const result = await this.repo.delete(id);
    return result.affected !== 0;
  }

  async filterExpenses(category, startDate, endDate) {
    // Query builder
    const qb = this.repo.createQueryBuilder("expense");
    // Add category filter
    if (category) qb.andWhere("expense.category = :category", { category });
    // Add date range filter
    if (startDate && endDate)
      qb.andWhere("expense.date BETWEEN :start AND :end", {
        start: startDate,
        end: endDate,
      });
    return qb.getMany();
  }

  async calculateMonthlyTotal(month, year) {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0);
    // Fetch expenses in the month
    const expenses = await this.repo
      .createQueryBuilder("expense")
      .where("expense.date BETWEEN :start AND :end", { start, end })
      .getMany();
      // Sum amounts
    return expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  }
}
