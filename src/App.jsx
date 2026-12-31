import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import Home from "./components/Home"
import Dashboard from "./components/Dashboard"
import { loadBudgets, loadTransactions, storeBudgets, storeTransactions } from "./utils/finance"

function App() {
  const reduceMotion = useReducedMotion()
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
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
  }

  return (
    <div className="min-h-screen min-w-[320px] scroll-smooth bg-canvas font-sans text-ink antialiased [&_*]:box-border [&_a]:no-underline [&_button]:cursor-pointer [&_button:active]:scale-[.98] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-accent [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-accent [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-accent [&_select:focus-visible]:outline-2 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-accent">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={page}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
        >
          {page === "dashboard"
            ? <Dashboard transactions={transactions} setTransactions={updateTransactions} budgets={budgets} setBudgets={updateBudgets} onHome={() => navigate("home")} onClear={clearLocalData} storageError={storageError} />
            : <Home onOpenDashboard={() => navigate("dashboard")} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
