import { Command } from 'commander';
import { addExpense, updateExpense, deleteExpense, listExpenses,  summarizeExpenses } from './expenseManager.js';


const program = new Command();

program
  .name('expense-tracker')
  .description('CLI application to manage your finances')
  //.version('1.0.0');

//  Add an expense 

program
  .command('add')
  .description('Add a new expense')
  .requiredOption('-d, --description <text>', 'Description of the expense')
  .requiredOption('-a, --amount <number>', 'Amount of the expense')
  .action((options) => {
    addExpense(options.description, options.amount);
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

  // List all expenses
  program
  .command('list')
  .description('View all saved expenses')
  .action(() => {
    listExpenses();
  });

  // View total summary of all expenses
  program
  .command('summary')
  .description('View total summary of all expenses')
  .action(() => {
    summarizeExpenses();
  });

program.parse(process.argv);
