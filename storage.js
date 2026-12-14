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
