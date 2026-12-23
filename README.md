# Expense Tracker CLI

A command-line interface (CLI) application built with **Node.js** to add, update, delete, list, categorize, summarize, budget, and export personal expenses using local JSON storage.

---

## Features Implemented

- **Add an Expense (`add`)**: Record a new expense with a description, amount, and optional category (defaults to `General`). Automatically assigns a unique incremental ID and the current date (`YYYY-MM-DD`).
- **Update an Expense (`update`)**: Modify the description, amount, or both for an existing expense by ID.
- **Delete an Expense (`delete`)**: Remove an existing expense permanently by ID.
- **View All Expenses (`list`)**: Display all saved expenses in an aligned, column-formatted table including `ID`, `Date`, `Category`, `Description`, and `Amount`.
- **View Total Summary (`summary`)**: Calculate and display the total spending across all saved expenses.
- **View Monthly Summary (`summary --month`)**: Calculate total spending for a specific month (`1–12`). Defaults to the current year and supports an optional `--year` flag.
- **Expense Categories & Filtering (`--category`)**: Tag expenses with a category when adding them and filter saved records case-insensitively with `list --category` (older records without a category display as `General`).
- **Monthly Budget & Overspending Warning (`budget`)**: Set a spending limit for any month (optional `--year`, defaults to the current year) saved in `data/budgets.json`, and display a warning whenever spending exceeds the budget.
- **Export to CSV (`export`)**: Export all saved expenses into a `.csv` file (`ID,Date,Category,Description,Amount`), defaulting to `expenses.csv` or a custom filename via `--file` (automatically appends `.csv` if omitted).
- **Local JSON Storage & Validation**: Automatically manages `data/expenses.json` and `data/budgets.json`, and validates descriptions, amounts, IDs, months, and years before saving changes.

---

## Usage Examples

**1. Add a new expense:**
```bash
node index.js add --description "Lunch" --amount 20 --category "Food"
```
Output:
```text
Expense added successfully (ID: 1)
```

*(Without `--category`, it defaults to `General`:)*
```bash
node index.js add --description "Groceries" --amount 100
```
Output:
```text
Expense added successfully (ID: 2)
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
ID    Date         Category       Description            Amount
-----------------------------------------------------------------
1     2026-12-23   Food           Lunch                  $20
2     2026-12-23   General        Groceries              $100
```

**5. View total summary:**
```bash
node index.js summary
```
Output:
```text
Total expenses: $120
```

**6. View monthly summary (defaults to current year, or pass `--year`):**
```bash
node index.js summary --month 12
node index.js summary --month 12 --year 2025
```
Output:
```text
Total expenses for December 2026: $120
Total expenses for December 2025: $0
```

**7. Filter expenses by category (case-insensitive):**
```bash
node index.js list --category "food"
```
Output:
```text
ID    Date         Category       Description            Amount
-----------------------------------------------------------------
1     2026-12-23   Food           Lunch                  $20
```

**8. Set a monthly budget (with overspending warning):**
```bash
node index.js budget --month 12 --amount 100
```
Output:
```text
Budget for December 2026 set to $100
Warning: You exceeded your December 2026 budget ($100) by $20! Total spent: $120
```

**9. Export expenses to a CSV file:**
```bash
node index.js export --file my-expenses.csv
```
Output:
```text
Exported 2 expenses to my-expenses.csv
```
