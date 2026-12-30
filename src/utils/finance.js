export const EXPENSE_CATEGORIES = ["Food", "Housing", "Transport", "Health", "Entertainment", "Other"]
export const INCOME_CATEGORIES = ["Salary", "Other"]
const TRANSACTIONS_KEY = "pocketflow.transactions.v1"
const BUDGETS_KEY = "pocketflow.budgets.v1"

export function currentMonth() {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
}

export function readLocalList(key) {
  try {
    const stored = window.localStorage.getItem(key)
    if (!stored) return []
    const value = JSON.parse(stored)
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

export function saveLocalList(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export const loadTransactions = () => readLocalList(TRANSACTIONS_KEY).filter((item) =>
  item && typeof item.id === "string" && typeof item.description === "string" &&
  Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
  (item.type === "income" || item.type === "expense") &&
  typeof item.category === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date),
)

export const loadBudgets = () => readLocalList(BUDGETS_KEY).filter((item) =>
  item && typeof item.id === "string" && typeof item.category === "string" &&
  Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
  /^\d{4}-\d{2}$/.test(item.month),
)

export const storeTransactions = (items) => saveLocalList(TRANSACTIONS_KEY, items)
export const storeBudgets = (items) => saveLocalList(BUDGETS_KEY, items)

export function currency(value, compact = false) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
    notation: compact && Math.abs(value) >= 10000 ? "compact" : "standard",
  }).format(value)
}

export const inMonth = (date, month) => date.slice(0, 7) === month

export function monthTotals(transactions, month) {
  const matching = transactions.filter((item) => inMonth(item.date, month))
  const income = matching.filter((item) => item.type === "income").reduce((sum, item) => sum + Number(item.amount), 0)
  const expenses = matching.filter((item) => item.type === "expense").reduce((sum, item) => sum + Number(item.amount), 0)
  return { income, expenses, balance: income - expenses }
}

export function categoryTotals(transactions, month) {
  const totals = new Map()
  for (const item of transactions) {
    if (item.type === "expense" && inMonth(item.date, month)) {
      totals.set(item.category, (totals.get(item.category) || 0) + Number(item.amount))
    }
  }
  return [...totals.entries()].map(([category, amount]) => ({ category, amount })).sort((a, b) => b.amount - a.amount)
}

export function budgetProgress(transactions, budget, month) {
  const spent = transactions
    .filter((item) => item.type === "expense" && item.category === budget.category && inMonth(item.date, month))
    .reduce((sum, item) => sum + Number(item.amount), 0)
  const limit = Number(budget.amount)
  return { spent, limit, remaining: limit - spent, percent: limit > 0 ? (spent / limit) * 100 : 0 }
}

export function formatMonth(month) {
  const [year, value] = month.split("-").map(Number)
  return new Date(year, value - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" })
}
