# Expense Tracker CLI

A command-line interface (CLI) application built with **Node.js** to add, update, delete, list, and summarize personal expenses using local JSON storage.

---

## Features Implemented

- **Add an Expense (`add`)**: Record a new expense with a description and amount. Automatically assigns a unique incremental ID and the current date (`YYYY-MM-DD`).
- **Update an Expense (`update`)**: Modify the description, amount, or both for an existing expense by ID.
- **Delete an Expense (`delete`)**: Remove an existing expense permanently by ID.
- **View All Expenses (`list`)**: Display all saved expenses in an aligned, column-formatted table.
- **View Total Summary (`summary`)**: Calculate and display the total spending across all saved expenses.
- **Local JSON Storage**: Automatically creates and manages `data/expenses.json` to persist expense records.
- **Input Validation**: Validates descriptions, numeric amounts, and expense IDs before modifying stored data.

---

## Usage Examples

**1. Add a new expense:**
```bash
node index.js add --description "Lunch" --amount 20
```
Output:
```text
Expense added successfully (ID: 1)
```

**2. Update an existing expense:**
```bash
node index.js update --id 1 --description "Dinner" --amount 50
```
Output:
```text
Expense updated successfully (ID: 1)
```

**3. Delete an expense:**
```bash
node index.js delete --id 1
```
Output:
```text
Expense deleted successfully (ID: 1)
```

**4. View all expenses:**
```bash
node index.js list
```
Output:
```text
ID    Date         Description               Amount
-------------------------------------------------------
1     2026-12-15   Lunch                     $20
2     2026-12-15   Groceries                 $100
```

**5. View total summary:**
```bash
node index.js summary
```
Output:
```text
Total expenses: \$120
```
