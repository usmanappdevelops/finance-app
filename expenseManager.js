import { loadExpenses, saveExpenses, loadBudgets, saveBudgets, saveCsvFile, } from './storage.js';

// Add a new expense
export function addExpense(description, amount, category = 'General') {
  if (!description || !description.trim()) {
    console.error('Error: Description cannot be empty.');
    return;
  }

  const parsedAmount = Number(amount);
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    console.error('Error: Please provide a valid positive amount.');
    return;
  }

  // if category is empty, set it to General
  const cleanCategory = category && category.trim() ? category.trim() : 'General';
  const expenses = loadExpenses();

  const nextId =
    expenses.length > 0 ? Math.max(...expenses.map((item) => item.id)) + 1 : 1;

  const today = new Date().toISOString().split('T')[0];

  const newExpense = {
    id: nextId,
    date: today,
    description: description.trim(),
    category: cleanCategory,
    amount: Number(parsedAmount.toFixed(2)),
  };

  expenses.push(newExpense);
  saveExpenses(expenses);

  console.log(`Expense added successfully (ID: ${nextId})`);
   const [yearNum, monthNum] = today.split('-').map(Number);
  checkBudgetWarning(expenses, monthNum, yearNum);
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
export function listExpenses(category) {
  const expenses = loadExpenses();

  if (expenses.length === 0) {
    console.log('No expenses found.');
    return;
  }

  let listToShow = expenses;

  if (category && category.trim()) {
    const target = category.trim().toLowerCase();


    listToShow = expenses.filter((expense) => {
      const itemCategory = (expense.category || 'General').toLowerCase();
      return itemCategory === target;
    });

    if (listToShow.length === 0) {
      console.log(`No expenses found in category "${category.trim()}".`);
      return;
    }
  }

  console.log(
    `${'ID'.padEnd(5)} ${'Date'.padEnd(12)} ${'Category'.padEnd(14)} ${'Description'.padEnd(22)} Amount`
  );
  console.log('-'.repeat(65));

  listToShow.forEach((expense) => {
    const id = String(expense.id).padEnd(5);
    const date = String(expense.date || '').padEnd(12);
    const cat = (expense.category || 'General').padEnd(14);
    const description = String(expense.description || '').padEnd(22);
    console.log(`${id} ${date} ${cat} ${description} $${expense.amount}`);
  });
}


// View total summary of all expenses
export function summarizeExpenses() {
  const expenses = loadExpenses();
  const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  console.log(`Total expenses: $${total}`);
}



// View summary for a specific month 
export function summarizeByMonth(month, year) {
  const monthNum = Number(month);

  if (!Number.isInteger(monthNum) || monthNum < 1 || monthNum > 12) {
    console.error('Error: Please provide a valid month between 1 and 12.');
    return;
  }

  // agar --year na diya jaye to current year (2026) use hoga
  const yearNum = year !== undefined ? Number(year) : new Date().getFullYear();

  if (!Number.isInteger(yearNum) || yearNum < 1900 || yearNum > 2100) {
    console.error('Error: Please provide a valid year.');
    return;
  }

  const expenses = loadExpenses();

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const monthlyExpenses = expenses.filter((item) => {
    if (!item.date) return false;
    const parts = item.date.split('-');
    const itemYear = Number(parts[0]);
    const itemMonth = Number(parts[1]);
    return itemYear === yearNum && itemMonth === monthNum;
  });

  const sum = monthlyExpenses.reduce((total, item) => total + Number(item.amount), 0);
  const finalTotal = Number(sum.toFixed(2));

  console.log(`Total expenses for ${months[monthNum - 1]} ${yearNum}: $${finalTotal}`);
}


//check budget warning after adding an expense
const budgetMonths = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// Check if spending for a month has crossed the saved budget
function checkBudgetWarning(expenses, monthNum, yearNum) {
  const budgets = loadBudgets();
  const key = `${yearNum}-${monthNum}`;
  const limit = budgets[key];

  if (limit === undefined) return;

  const spent = expenses
    .filter((item) => {
      if (!item.date) return false;
      const parts = item.date.split('-');
      return Number(parts[0]) === yearNum && Number(parts[1]) === monthNum;
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalSpent = Number(spent.toFixed(2));

  if (totalSpent > limit) {
    const extra = Number((totalSpent - limit).toFixed(2));
    console.log(
      `Warning: You exceeded your ${budgetMonths[monthNum - 1]} ${yearNum} budget ($${limit}) by $${extra}! Total spent: $${totalSpent}`
    );
  }
}

// Set a monthly budget
export function setBudget(month, amount, year) {
  const monthNum = Number(month);
  const budgetAmount = Number(amount);

  if (!Number.isInteger(monthNum) || monthNum < 1 || monthNum > 12) {
    console.error('Error: Please provide a valid month between 1 and 12.');
    return;
  }

  if (isNaN(budgetAmount) || budgetAmount <= 0) {
    console.error('Error: Please provide a valid positive budget amount.');
    return;
  }

  const yearNum = year !== undefined ? Number(year) : new Date().getFullYear();
  if (!Number.isInteger(yearNum) || yearNum < 1900 || yearNum > 2100) {
    console.error('Error: Please provide a valid year.');
    return;
  }

  const budgets = loadBudgets();
  const key = `${yearNum}-${monthNum}`;
  budgets[key] = Number(budgetAmount.toFixed(2));
  saveBudgets(budgets);

  console.log(`Budget for ${budgetMonths[monthNum - 1]} ${yearNum} set to $${budgets[key]}`);

  // warn immediately if current spending is already over this budget
  const expenses = loadExpenses();
  checkBudgetWarning(expenses, monthNum, yearNum);
}


// Wrap text in quotes if it has commas, quotes, or line breaks
function formatCsvField(value) {
  const text = String(value ?? '');
  if (text.includes(',') || text.includes('"') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

// Export all saved expenses to a CSV file
export function exportExpenses(fileName = 'expenses.csv') {
  const expenses = loadExpenses();

  if (expenses.length === 0) {
    console.log('No expenses to export.');
    return;
  }

  // Add .csv at the end if the user forgot it
  const cleanName = fileName.trim() || 'expenses.csv';
  const finalName = cleanName.toLowerCase().endsWith('.csv')
    ? cleanName
    : `${cleanName}.csv`;

  const rows = ['ID,Date,Category,Description,Amount'];

  expenses.forEach((expense) => {
    const row = [
      expense.id,
      expense.date || '',
      formatCsvField(expense.category || 'General'),
      formatCsvField(expense.description || ''),
      expense.amount,
    ].join(',');

    rows.push(row);
  });

  saveCsvFile(finalName, rows.join('\n'));
  console.log(`Exported ${expenses.length} expenses to ${finalName}`);
}
