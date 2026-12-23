import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const EXPENSES_FILE = path.join(DATA_DIR, 'expenses.json');


// sir ye function check krta ha ka File Exists krty ha ya nhi. 

function ensureFileExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(EXPENSES_FILE)) {
    fs.writeFileSync(EXPENSES_FILE, JSON.stringify([], null, 2));
  }
}

// sir ye function expenses load krna ka lia use hota hai.

export function loadExpenses() {
  ensureFileExists();
  const data = fs.readFileSync(EXPENSES_FILE, 'utf-8');
  return JSON.parse(data);
}

// sir ye function expenses save krna ka lia use hota hai.

export function saveExpenses(expenses) {
  ensureFileExists();
  fs.writeFileSync(EXPENSES_FILE, JSON.stringify(expenses, null, 2));
}


//  Separate file for monthly budgets
const budgetsFile = path.join(process.cwd(), 'data', 'budgets.json');

// Read saved monthly budgets
export function loadBudgets() {
  const dir = path.dirname(budgetsFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(budgetsFile)) {
    return {};
  }

  const raw = fs.readFileSync(budgetsFile, 'utf-8');
  if (!raw.trim()) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

// Save monthly budgets to budgets.json
export function saveBudgets(budgets) {
  const dir = path.dirname(budgetsFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(budgetsFile, JSON.stringify(budgets, null, 2), 'utf-8');
}


// Save exported CSV file inside the project folder
export function saveCsvFile(fileName, content) {
  const filePath = path.resolve(process.cwd(), fileName);
  const dir = path.dirname(filePath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(filePath, content, 'utf-8');
  return filePath;
}
