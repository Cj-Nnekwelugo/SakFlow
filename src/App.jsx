import { useEffect, useState } from "react"
import Home from "./components/Home"
import Dashboard from "./components/Dashboard"
import { loadBudgets, loadTransactions, storeBudgets, storeTransactions } from "./utils/finance"

function App() {
  const [page, setPage] = useState(() => window.location.pathname === "/dashboard" ? "dashboard" : "home")
  const [transactions, setTransactions] = useState(loadTransactions)
  const [budgets, setBudgets] = useState(loadBudgets)
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    const handleBack = () => setPage(window.location.pathname === "/dashboard" ? "dashboard" : "home")
    window.addEventListener("popstate", handleBack)
    return () => window.removeEventListener("popstate", handleBack)
  }, [])

  function updateTransactions(next) {
    const transactionsSaved = storeTransactions(next)
    const budgetsSaved = storeBudgets(budgets)
    setStorageError(!transactionsSaved || !budgetsSaved)
    setTransactions(next)
  }

  function updateBudgets(next) {
    const transactionsSaved = storeTransactions(transactions)
    const budgetsSaved = storeBudgets(next)
    setStorageError(!transactionsSaved || !budgetsSaved)
    setBudgets(next)
  }

  function clearLocalData() {
    const transactionsSaved = storeTransactions([])
    const budgetsSaved = storeBudgets([])
    setStorageError(!transactionsSaved || !budgetsSaved)
    setTransactions([])
    setBudgets([])
  }

  function navigate(nextPage) {
    const path = nextPage === "dashboard" ? "/dashboard" : "/"
    if (window.location.pathname !== path) window.history.pushState({}, "", path)
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return page === "dashboard"
    ? <Dashboard transactions={transactions} setTransactions={updateTransactions} budgets={budgets} setBudgets={updateBudgets} onHome={() => navigate("home")} onClear={clearLocalData} storageError={storageError} />
    : <Home onOpenDashboard={() => navigate("dashboard")} />
}

export default App
