# Expense Tracker CLI

A command-line interface (CLI) application built with **Node.js** to add, update, and store personal expenses locally using JSON.

---

## Features Implemented

- **Add an Expense (`add`)**: Record a new expense with a description and amount. Automatically assigns a unique incremental ID and the current date (`YYYY-MM-DD`).

- **Update an Expense (`update`)**: Modify the description, amount, or both for an existing expense using its ID.

- **Local JSON Storage**: Automatically creates and manages `data/expenses.json` to persist expense records.

- **Input Validation**: Validates descriptions, numeric amounts, and expense IDs before saving changes.

---
