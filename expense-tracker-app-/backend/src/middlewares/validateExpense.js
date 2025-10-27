// Helper function to create a 400 Bad Request error
const createHttpError = (status, message) => {
    const error = new Error(message);
    // @ts-ignore
    error.status = status; 
    return error;
};

// Simple date validation (checks basic YYYY-MM-DD format and if it's a valid date)
const isValidDate = (dateString) => {
    if (typeof dateString !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return false;
    const date = new Date(dateString);
    // Checks if date object is valid and the date format matches the input exactly
    return !isNaN(date.getTime()) && date.toISOString().slice(0,10) === dateString;
};

const validateExpense = (req, res, next) => {
  const { title, amount, category, date } = req.body;

  // 1. Check for missing required fields
  if (!title || amount === undefined || !category || !date) {
    return next(createHttpError(400, "All fields (title, amount, category, date) are required."));
  }

  // 2. Validate Amount (must be a positive number)
  const parsedAmount = Number(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    return next(createHttpError(400, "Amount must be a positive number."));
  }
  
  // 3. Validate Title and Category (must be non-empty strings)
  if (typeof title !== 'string' || title.trim().length === 0) {
    return next(createHttpError(400, "Title cannot be empty."));
  }
  if (typeof category !== 'string' || category.trim().length === 0) {
    return next(createHttpError(400, "Category cannot be empty."));
  }

  // 4. Validate Date format (YYYY-MM-DD)
  if (!isValidDate(date)) {
    return next(createHttpError(400, "Date must be a valid date in YYYY-MM-DD format."));
  }
  
  // Ensure the amount is stored as a number (TypeORM expects correct type)
  req.body.amount = parsedAmount;

  next();
};

export default validateExpense;