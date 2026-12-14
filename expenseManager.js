import { loadExpenses, saveExpenses } from './storage.js';

//  Add an expense
export function addExpense(description, amount) {
  const parsedAmount = Number(amount);

  if (!description || description.trim() === '') {
    console.error('Error: Description cannot be empty.');
    return;
  }

  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    console.error('Error: Amount must be a positive number.');
    return;
  }

  const expenses = loadExpenses();

  const newId =
    expenses.length > 0
      ? Math.max(...expenses.map((item) => item.id)) + 1
      : 1;

  const newExpense = {
    id: newId,
    date: new Date().toISOString().split('T')[0],
    description: description.trim(),
    amount: parsedAmount,
  };

  expenses.push(newExpense);
  saveExpenses(expenses);

  console.log(`Expense added successfully (ID: ${newId})`);
}

// Point 2: Update an expense
export function updateExpense(id, description, amount) {
  const parsedId = Number(id);

  if (isNaN(parsedId) || parsedId <= 0) {
    console.error('Error: Please provide a valid expense ID.');
    return;
  }

  if (description === undefined && amount === undefined) {
    console.error('Error: Provide at least --description or --amount to update.');
    return;
  }

  if (description !== undefined && description.trim() === '') {
    console.error('Error: Description cannot be empty.');
    return;
  }

  let parsedAmount;
  if (amount !== undefined) {
    parsedAmount = Number(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      console.error('Error: Amount must be a positive number.');
      return;
    }
  }

  const expenses = loadExpenses();
  const expense = expenses.find((item) => item.id === parsedId);

  if (!expense) {
    console.error(`Error: Expense with ID ${parsedId} not found.`);
    return;
  }

  if (description !== undefined) {
    expense.description = description.trim();
  }

  if (parsedAmount !== undefined) {
    expense.amount = parsedAmount;
  }

  saveExpenses(expenses);
  console.log(`Expense updated successfully (ID: ${parsedId})`);
}
