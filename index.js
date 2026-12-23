import { Command } from 'commander';
import { addExpense, updateExpense, deleteExpense, listExpenses,  summarizeExpenses,  summarizeByMonth, setBudget, exportExpenses, } from './expenseManager.js';


const program = new Command();

program
  .name('expense-tracker')
  .description('CLI application to manage your finances')


// Add a new expense
program
  .command('add')
  .description('Add a new expense')
  .requiredOption('--description <text>', 'Expense description')
  .requiredOption('--amount <number>', 'Expense amount')
  .option('--category <name>', 'Expense category', 'General')
  .action((options) => {
    addExpense(options.description, options.amount, options.category);
  });


  // Update an expense

program
  .command('update')
  .description('Update an existing expense')
  .requiredOption('--id <number>', 'ID of the expense to update')
  .option('-d, --description <text>', 'New description')
  .option('-a, --amount <number>', 'New amount')
  .action((options) => {
    updateExpense(options.id, options.description, options.amount);
  });

  // Delete an expense

program
  .command('delete')
  .description('Delete an existing expense')
  .requiredOption('--id <number>', 'ID of the expense to delete')
  .action((options) => {
    deleteExpense(options.id);
  });

 // View all expenses 
program
  .command('list')
  .description('View all saved expenses')
  .option('--category <name>', 'Filter expenses by category')
  .action((options) => {
    listExpenses(options.category);
  });

 
  // View total summary or monthly summary

program
  .command('summary')
  .description('View total expenses or summary for a specific month')
  .option('--month <number>', 'Filter summary by month (1-12)')
  .option('--year <number>', 'Filter summary by year (defaults to current year)')
  .action((options) => {
    if (options.month !== undefined) {
      summarizeByMonth(options.month, options.year);
    } else {
      summarizeExpenses();
    }
  });

  // Set monthly budget
program
  .command('budget')
  .description('Set a monthly spending budget')
  .requiredOption('--month <number>', 'Month number (1-12)')
  .requiredOption('--amount <number>', 'Budget amount')
  .option('--year <number>', 'Year for the budget (defaults to current year)')
  .action((options) => {
    setBudget(options.month, options.amount, options.year);
  });


  // Export expenses to CSV
program
  .command('export')
  .description('Export all saved expenses to a CSV file')
  .option('--file <name>', 'Output CSV file name', 'expenses.csv')
  .action((options) => {
    exportExpenses(options.file);
  });

program.parse(process.argv);
