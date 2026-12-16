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

// Update an expense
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


// Delete an expense
export function deleteExpense(id) {
  const parsedId = Number(id);

  if (isNaN(parsedId) || parsedId <= 0) {
    console.error('Error: Please provide a valid expense ID.');
    return;
  }

  const expenses = loadExpenses();
  const index = expenses.findIndex((item) => item.id === parsedId);

  if (index === -1) {
    console.error(`Error: Expense with ID ${parsedId} not found.`);
    return;
  }

  expenses.splice(index, 1);
  saveExpenses(expenses);

  console.log(`Expense deleted successfully (ID: ${parsedId})`);
}


// View all expenses
export function listExpenses() {
  const expenses = loadExpenses();

  if (expenses.length === 0) {
    console.log('No expenses found.');
    return;
  }

  console.log(
    `${'ID'.padEnd(5)} ${'Date'.padEnd(12)} ${'Description'.padEnd(25)} Amount`
  );
  console.log('-'.repeat(55));

  expenses.forEach((expense) => {
    const id = String(expense.id).padEnd(5);
    const date = expense.date.padEnd(12);
    const description = expense.description.padEnd(25);
    console.log(`${id} ${date} ${description} $${expense.amount}`);
  });
}


// View total summary of all expenses
export function summarizeExpenses() {
  const expenses = loadExpenses();
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  console.log(`Total expenses: $${total}`);
}
