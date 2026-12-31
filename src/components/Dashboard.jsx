import { useEffect, useMemo, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowLeft, faArrowRight, faArrowRightArrowLeft, faArrowTrendDown, faArrowTrendUp,
  faBullseye, faCalendarDays, faCarSide, faChartPie, faEllipsis, faHeartPulse, faHouse,
  faMagnifyingGlass, faMoneyBillWave, faPlus, faShapes, faTicket, faUtensils,
  faWallet, faWandMagicSparkles, faXmark,
} from "@fortawesome/free-solid-svg-icons"
import {
  budgetProgress, categoryTotals, currency, EXPENSE_CATEGORIES, formatMonth,
  INCOME_CATEGORIES, monthTotals,
} from "../utils/finance"
import sakflowLogo from "../assets/sakflow-logo.PNG"

const today = () => {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
}

const buttonGreen = "inline-flex items-center justify-center gap-2 rounded-lg border-0 bg-accent px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-50"
const panel = "rounded-2xl border border-line bg-white p-4 shadow-sm md:p-5"
const inputClass = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-700 outline-none transition focus:border-accent focus:ring-2 focus:ring-emerald-100"

function Icon({ icon }) {
  return <FontAwesomeIcon className="inline-grid w-4 place-items-center text-sm" icon={icon} aria-hidden="true" />
}

function Modal({ title, onClose, children }) {
  useEffect(() => {
    const handleEscape = (event) => event.key === "Escape" && onClose()
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-5 backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="max-h-[92vh] w-full max-w-md overflow-auto rounded-2xl bg-white p-6 shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="mb-5 flex items-center justify-between">
          <div><span className="text-[9px] font-bold uppercase tracking-[.15em] text-accent-dark">SakFlow</span><h2 id="modal-title" className="mb-0 mt-1 text-2xl font-semibold tracking-tight">{title}</h2></div>
          <button className="grid h-8 w-8 place-items-center rounded-lg border-0 bg-slate-100 text-lg text-slate-500" onClick={onClose} aria-label="Close dialog"><FontAwesomeIcon icon={faXmark} aria-hidden="true" /></button>
        </div>
        {children}
      </section>
    </div>
  )
}

function TransactionForm({ initial, onSave, onCancel }) {
  const [type, setType] = useState(initial?.type || "expense")
  const [description, setDescription] = useState(initial?.description || "")
  const [amount, setAmount] = useState(initial?.amount ?? "")
  const [category, setCategory] = useState(initial?.category || "Food")
  const [date, setDate] = useState(initial?.date || today())
  const [error, setError] = useState("")
  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
  function submit(event) {
    event.preventDefault()
    const parsedAmount = Number(amount)
    if (!description.trim()) return setError("Add a short description to continue.")
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) return setError("Enter an amount greater than zero.")
    if (!date) return setError("Choose a date for this transaction.")
    onSave({ type, description: description.trim(), amount: Math.round(parsedAmount * 100) / 100, category, date })
  }
  return <form className="grid gap-4" onSubmit={submit}>
    <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
      <button type="button" className={`rounded-lg border-0 py-2.5 text-xs font-medium ${type === "expense" ? "bg-white text-accent-dark shadow-sm" : "bg-transparent text-slate-500"}`} onClick={() => { setType("expense"); setCategory("Food") }}>Expense</button>
      <button type="button" className={`rounded-lg border-0 py-2.5 text-xs font-medium ${type === "income" ? "bg-white text-accent-dark shadow-sm" : "bg-transparent text-slate-500"}`} onClick={() => { setType("income"); setCategory("Salary") }}>Income</button>
    </div>
    <label className="grid gap-2 text-xs font-medium text-slate-600">Description<input autoFocus maxLength="80" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="e.g. Weekly groceries" className={inputClass} /></label>
    <label className="grid gap-2 text-xs font-medium text-slate-600">Amount<input type="number" min="0.01" step="0.01" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" className={inputClass} /></label>
    <div className="grid grid-cols-2 gap-3">
      <label className="grid gap-2 text-xs font-medium text-slate-600">Category<select value={category} onChange={(event) => setCategory(event.target.value)} className={inputClass}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="grid gap-2 text-xs font-medium text-slate-600">Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={inputClass} /></label>
    </div>
    {error && <p className="m-0 rounded-lg bg-red-50 px-3 py-2.5 text-xs text-warn" role="alert">{error}</p>}
    <div className="flex justify-end gap-2 pt-2"><button type="button" className="rounded-lg border-0 bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-600" onClick={onCancel}>Cancel</button><button className={buttonGreen} type="submit">{initial ? "Save changes" : "Add transaction"}</button></div>
  </form>
}

function BudgetForm({ initial, month, budgets, onSave, onCancel }) {
  const [category, setCategory] = useState(initial?.category || EXPENSE_CATEGORIES.find((item) => !budgets.some((budget) => budget.month === month && budget.category === item)) || "Food")
  const [amount, setAmount] = useState(initial?.amount ?? "")
  const [error, setError] = useState("")
  const available = EXPENSE_CATEGORIES.filter((item) => item === initial?.category || !budgets.some((budget) => budget.month === month && budget.category === item))
  function submit(event) {
    event.preventDefault()
    const parsedAmount = Number(amount)
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) return setError("Enter a budget limit greater than zero.")
    if (budgets.some((budget) => budget.id !== initial?.id && budget.month === month && budget.category === category)) return setError("There’s already a budget for this category this month.")
    onSave({ category, amount: Math.round(parsedAmount * 100) / 100, month })
  }
  return <form className="grid gap-4" onSubmit={submit}>
    <label className="grid gap-2 text-xs font-medium text-slate-600">Category<select value={category} onChange={(event) => setCategory(event.target.value)} className={inputClass}>{available.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label className="grid gap-2 text-xs font-medium text-slate-600">Monthly limit<input type="number" min="0.01" step="0.01" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="e.g. 400" className={inputClass} /></label>
    <p className="m-0 text-[10px] text-muted">This limit is for <strong className="text-slate-700">{formatMonth(month)}</strong>. You can update it any time.</p>
    {error && <p className="m-0 rounded-lg bg-red-50 px-3 py-2.5 text-xs text-warn" role="alert">{error}</p>}
    <div className="flex justify-end gap-2 pt-2"><button type="button" className="rounded-lg border-0 bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-600" onClick={onCancel}>Cancel</button><button className={buttonGreen} type="submit">{initial ? "Save changes" : "Create budget"}</button></div>
  </form>
}

function EmptyState({ icon = faWandMagicSparkles, title, text, action, onAction }) {
  return <div className="flex min-h-40 flex-col items-center justify-center px-3 py-5 text-center"><span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-soft-blue text-lg text-blue"><FontAwesomeIcon icon={icon} aria-hidden="true" /></span><h3 className="mb-1 text-xs font-semibold text-slate-700">{title}</h3><p className="mb-3 max-w-60 text-[10px] leading-5 text-muted">{text}</p>{action && <button className={buttonGreen} onClick={onAction}>{action}</button>}</div>
}

function categoryIcon(category) {
  return {
    Food: faUtensils,
    Housing: faHouse,
    Transport: faCarSide,
    Health: faHeartPulse,
    Entertainment: faTicket,
    Salary: faMoneyBillWave,
  }[category] || faShapes
}

function TransactionRows({ rows, onEdit, onDelete, onAdd, compact = false }) {
  if (!rows.length) return <EmptyState icon={faArrowTrendUp} title="Nothing here just yet" text="Add a transaction to start building your money picture." action="Add a transaction" onAction={onAdd} />
  return <div>{rows.map((item) => <div className="flex min-h-14 items-center gap-2 border-t border-slate-100 md:gap-3" key={item.id}>
    <span className={`grid h-9 w-9 flex-none place-items-center rounded-xl text-sm ${item.type === "income" ? "bg-soft-green text-accent-dark" : "bg-soft-blue text-blue"}`}><FontAwesomeIcon icon={categoryIcon(item.category)} aria-hidden="true" /></span>
    <div className="grid min-w-0 flex-1 gap-1"><strong className="overflow-hidden text-ellipsis whitespace-nowrap text-[10px] font-medium text-slate-700 md:text-xs">{item.description}</strong><span className="text-[10px] text-slate-400">{item.category} · {new Date(`${item.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
    <strong className={`whitespace-nowrap text-[10px] font-semibold md:text-xs ${item.type === "income" ? "text-accent-dark" : "text-slate-600"}`}>{item.type === "income" ? "+" : "−"}{currency(item.amount)}</strong>
    {!compact && <div className="flex gap-1"><button className="rounded-md border-0 bg-transparent px-1.5 py-1.5 text-[8px] text-slate-400 hover:bg-soft-green hover:text-accent-dark md:px-2 md:text-[10px]" onClick={() => onEdit(item)}>Edit</button><button className="rounded-md border-0 bg-transparent px-1.5 py-1.5 text-[8px] text-slate-400 hover:bg-red-50 hover:text-warn md:px-2 md:text-[10px]" onClick={() => onDelete(item)}>Delete</button></div>}
  </div>)}</div>
}

function BudgetCard({ budget, transactions, onEdit, onDelete }) {
  const reduceMotion = useReducedMotion()
  const progress = budgetProgress(transactions, budget, budget.month)
  const state = progress.percent >= 100 ? "over" : progress.percent >= 80 ? "close" : "good"
  const bar = state === "over" ? "bg-warn" : state === "close" ? "bg-amber-500" : "bg-accent"
  return <motion.article initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} whileHover={reduceMotion ? undefined : { y: -5, scale: 1.01, transition: { type: "spring", stiffness: 320, damping: 22 } }} className="rounded-2xl border border-line bg-white p-5 shadow-sm transition-shadow hover:shadow-lg">
    <div className="mb-4 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-soft-blue text-sm text-blue"><FontAwesomeIcon icon={categoryIcon(budget.category)} aria-hidden="true" /></span><div className="grid flex-1 gap-1"><strong className="text-sm text-slate-700">{budget.category}</strong><span className="text-[10px] text-muted">{currency(progress.spent)} spent</span></div><button className="grid h-7 w-7 place-items-center rounded-lg border-0 bg-slate-100 text-xs text-slate-500" onClick={onEdit} aria-label={`Edit ${budget.category} budget`}><FontAwesomeIcon icon={faEllipsis} aria-hidden="true" /></button></div>
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100"><motion.span initial={{ width: 0 }} animate={{ width: `${Math.min(progress.percent, 100)}%` }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }} className={`block h-full rounded-full ${bar}`} /></div>
    <div className="mt-2 flex justify-between text-[10px] text-slate-400"><span>{Math.round(progress.percent)}% used</span><strong className={state === "over" ? "text-warn" : "text-accent-dark"}>{progress.remaining >= 0 ? `${currency(progress.remaining)} left` : `${currency(Math.abs(progress.remaining))} over`}</strong></div>
    <div className="mt-3 flex justify-between border-t border-slate-100 pt-2.5 text-[9px] text-slate-400"><span>of {currency(progress.limit)} monthly limit</span><button className="border-0 bg-transparent text-[9px] text-slate-400 hover:text-warn" onClick={onDelete}>Remove</button></div>
  </motion.article>
}

function MonthControl({ month, onChange }) {
  return <label className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm text-blue md:px-3 md:py-2"><span className="sr-only">Choose month</span><FontAwesomeIcon icon={faCalendarDays} aria-hidden="true" /><input className="border-0 bg-transparent text-xs text-slate-600 outline-none" type="month" value={month} onChange={(event) => event.target.value && onChange(event.target.value)} /></label>
}

export default function Dashboard({ transactions, setTransactions, budgets, setBudgets, onHome, onClear, storageError }) {
  const reduceMotion = useReducedMotion()
  const [section, setSection] = useState("Dashboard")
  const [month, setMonth] = useState(() => { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}` })
  const [transactionModal, setTransactionModal] = useState(null)
  const [budgetModal, setBudgetModal] = useState(null)
  const [filterType, setFilterType] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")
  const [notice, setNotice] = useState("")
  const totals = useMemo(() => monthTotals(transactions, month), [transactions, month])
  const categories = useMemo(() => categoryTotals(transactions, month), [transactions, month])
  const monthTransactions = useMemo(() => transactions.filter((item) => item.date.startsWith(month)).sort((a, b) => b.date.localeCompare(a.date)), [transactions, month])
  const monthBudgets = budgets.filter((item) => item.month === month)
  const canAddBudget = monthBudgets.length < EXPENSE_CATEGORIES.length
  const filteredTransactions = monthTransactions.filter((item) => (filterType === "all" || item.type === filterType) && (filterCategory === "all" || item.category === filterCategory))

  function saveTransaction(data) {
    const old = transactionModal?.id
    const next = old ? transactions.map((item) => item.id === old ? { ...item, ...data } : item) : [{ ...data, id: crypto.randomUUID() }, ...transactions]
    setTransactions(next); setTransactionModal(null); setNotice(old ? "Transaction updated." : "Transaction added.")
  }
  function deleteTransaction(item) {
    if (window.confirm(`Delete “${item.description}”? This can’t be undone.`)) {
      setTransactions(transactions.filter((entry) => entry.id !== item.id)); setNotice("Transaction deleted.")
    }
  }
  function saveBudget(data) {
    const old = budgetModal?.id
    const next = old ? budgets.map((item) => item.id === old ? { ...item, ...data } : item) : [{ ...data, id: crypto.randomUUID() }, ...budgets]
    setBudgets(next); setBudgetModal(null); setNotice(old ? "Budget updated." : "Budget created.")
  }
  function deleteBudget(item) {
    if (window.confirm(`Remove your ${item.category} budget for ${formatMonth(item.month)}?`)) {
      setBudgets(budgets.filter((entry) => entry.id !== item.id)); setNotice("Budget removed.")
    }
  }
  function clearData() {
    if (window.confirm("Clear all SakFlow transactions and budgets saved in this browser? This can’t be undone.")) {
      onClear(); setNotice("All local SakFlow data has been cleared.")
    }
  }
  const nav = [["Dashboard", faChartPie], ["Transactions", faArrowRightArrowLeft], ["Budgets", faBullseye]]
  const chartColors = ["bg-accent", "bg-blue-400", "bg-amber-400", "bg-violet-400", "bg-rose-400"]

  return <div className="relative flex min-h-screen flex-col bg-canvas text-ink md:block">
    <aside className="sticky top-0 z-20 flex h-auto w-full flex-wrap items-center border-b border-line bg-white px-0 py-0 md:h-[68px] md:flex-nowrap md:gap-8 md:px-8">
      <a className="hidden shrink-0 items-center gap-2.5 text-lg font-bold md:flex" href="#" onClick={(event) => { event.preventDefault(); onHome() }}><img className="h-8 w-8 object-contain" src={sakflowLogo} alt="" /><span>Sak<span className="font-normal text-muted">Flow</span></span></a>
      <nav className="flex w-full gap-1 overflow-x-auto px-3 py-2 md:w-auto md:px-0" aria-label="Dashboard navigation">{nav.map(([name, icon]) => <button key={name} onClick={() => setSection(name)} className={`relative flex shrink-0 items-center gap-2 rounded-lg border-0 px-3 py-2 text-[10px] font-medium transition md:px-4 md:py-2.5 md:text-xs ${section === name ? "bg-accent text-white shadow-sm hover:bg-accent-dark" : "bg-transparent text-slate-500 hover:bg-slate-50 hover:text-accent-dark"}`}><Icon icon={icon} />{name}{name === "Transactions" && transactions.length > 0 && <span className="hidden min-w-5 rounded-full bg-white/20 px-1.5 py-0.5 text-center text-[9px] md:inline">{transactions.length}</span>}</button>)}</nav>
      <div className="ml-auto hidden items-center gap-2 md:flex">
        <button className="rounded-lg border-0 bg-transparent px-2.5 py-2 text-[10px] text-slate-400 hover:bg-red-50 hover:text-warn" onClick={clearData}>Clear all local data</button>
        <button className="inline-flex items-center gap-2 rounded-lg border-0 bg-transparent px-2.5 py-2 text-[10px] text-slate-400 hover:bg-soft-blue hover:text-blue" onClick={onHome}><FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" /> Back to home</button>
      </div>
    </aside>

    <main className="min-w-0 flex-1">
      <header className="mx-auto flex h-[58px] max-w-7xl items-center gap-4 border-b border-line bg-white px-4 md:h-[66px] md:px-8">
        <div className="block md:hidden"><a className="inline-flex items-center gap-2 text-base font-bold" href="#" onClick={(event) => { event.preventDefault(); onHome() }}><img className="h-6 w-6 object-contain" src={sakflowLogo} alt="" /><span>Sak<span className="font-normal text-muted">Flow</span></span></a></div>
        <div className="flex-1" />
        <button className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-2 text-[10px] font-semibold text-slate-600 transition hover:bg-soft-blue hover:text-blue md:hidden" onClick={onHome} aria-label="Go back to homepage"><FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" /> Home</button>
        <span className="hidden items-center gap-2 text-[10px] text-slate-500 md:inline-flex"><i className="block h-2 w-2 rounded-full bg-accent ring-4 ring-emerald-50" /> Local & private</span>
        <button className={buttonGreen} onClick={() => setTransactionModal({})}><FontAwesomeIcon icon={faPlus} aria-hidden="true" /> Add transaction</button>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 py-7 md:px-8 md:py-8">
        <div className="mb-5 flex flex-col items-start justify-between gap-4 md:mb-6 md:flex-row md:items-end">
          <div><div className="text-[10px] font-bold uppercase tracking-[.15em] text-accent-dark">YOUR MONEY, IN THE MOMENT</div><h1 className="mb-1 mt-2 text-3xl font-semibold tracking-tight">{section === "Dashboard" ? "A little more in flow." : section}</h1><p className="mb-0 text-xs text-muted">{section === "Dashboard" ? "Here’s how things are looking, all in one place." : section === "Transactions" ? "Every little thing that comes in or goes out." : "A gentle plan for the things you spend on."}</p></div>
          <MonthControl month={month} onChange={setMonth} />
        </div>
        {storageError && <div role="alert" className="mb-4 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-xs text-orange-800">Your browser couldn’t save changes locally. Check its storage settings and try again.</div>}
        {notice && <div role="status" className="mb-4 flex items-center justify-between rounded-lg border border-emerald-100 bg-soft-green px-4 py-3 text-xs text-emerald-800">{notice}<button className="border-0 bg-transparent text-base text-current" onClick={() => setNotice("")} aria-label="Dismiss notification"><FontAwesomeIcon icon={faXmark} aria-hidden="true" /></button></div>}

        {section === "Dashboard" && <>
          <div className="mb-4 grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-4">
            <motion.article initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.4 }} whileHover={reduceMotion ? undefined : { y: -5, transition: { type: "spring", stiffness: 320, damping: 22 } }} className="min-h-28 rounded-2xl border border-line bg-white p-3 shadow-sm transition-shadow hover:shadow-lg md:min-h-32 md:p-5"><div className="flex items-center justify-between text-[9px] text-muted md:text-xs"><span>Money in</span><span className="grid h-6 w-6 place-items-center rounded-xl bg-soft-green text-xs text-accent-dark md:h-8 md:w-8 md:text-base"><FontAwesomeIcon icon={faArrowTrendUp} aria-hidden="true" /></span></div><strong className="mt-2.5 block text-xl font-semibold md:mt-3 md:text-2xl">{currency(totals.income)}</strong><small className="mt-1 block text-[9px] text-slate-400">Income this month</small></motion.article>
            <motion.article initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.07 }} whileHover={reduceMotion ? undefined : { y: -5, transition: { type: "spring", stiffness: 320, damping: 22 } }} className="min-h-28 rounded-2xl border border-line bg-white p-3 shadow-sm transition-shadow hover:shadow-lg md:min-h-32 md:p-5"><div className="flex items-center justify-between text-[9px] text-muted md:text-xs"><span>Money out</span><span className="grid h-6 w-6 place-items-center rounded-xl bg-soft-blue text-xs text-blue md:h-8 md:w-8 md:text-base"><FontAwesomeIcon icon={faArrowTrendDown} aria-hidden="true" /></span></div><strong className="mt-2.5 block text-xl font-semibold md:mt-3 md:text-2xl">{currency(totals.expenses)}</strong><small className="mt-1 block text-[9px] text-slate-400">Expenses this month</small></motion.article>
            <motion.article initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.14 }} whileHover={reduceMotion ? undefined : { y: -5, transition: { type: "spring", stiffness: 320, damping: 22 } }} className="min-h-28 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3 shadow-sm transition-shadow hover:shadow-lg md:min-h-32 md:p-5"><div className="flex items-center justify-between text-[9px] text-muted md:text-xs"><span>Still in your pocket</span><span className="grid h-6 w-6 place-items-center rounded-xl bg-white text-xs text-accent-dark md:h-8 md:w-8 md:text-base"><FontAwesomeIcon icon={faWallet} aria-hidden="true" /></span></div><strong className="mt-2.5 block text-xl font-semibold md:mt-3 md:text-2xl">{currency(totals.balance)}</strong><small className="mt-1 block text-[9px] text-slate-400">{totals.balance < 0 ? "Spending is above income" : "Income minus expenses"}</small></motion.article>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 md:gap-4">
            <section className={panel}><div className="mb-5 flex items-center justify-between"><div><h2 className="mb-1 text-sm font-semibold text-slate-800">Where it’s going</h2><p className="mb-0 text-[10px] text-slate-400">Spending by category · {formatMonth(month)}</p></div><span className="grid h-8 w-8 place-items-center rounded-xl bg-soft-blue text-blue"><FontAwesomeIcon icon={faChartPie} aria-hidden="true" /></span></div>
              {categories.length ? <div>{categories.slice(0, 5).map((item, index) => <div className="mb-4" key={item.category}><div className="mb-2 flex justify-between text-[10px] text-slate-600"><span className="flex items-center gap-2"><i className={`h-2 w-2 rounded-full ${chartColors[index]}`} />{item.category}</span><strong>{currency(item.amount)}</strong></div><div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100"><span className={`block h-full rounded-full ${chartColors[index]}`} style={{ width: `${Math.max(4, item.amount / categories[0].amount * 100)}%` }} /></div></div>)}<p className="mt-4 text-[9px] text-slate-400">A clear view of your recorded expenses this month.</p></div> : <EmptyState icon={faChartPie} title="Your spending picture starts here" text="Add an expense and we’ll show you where it’s going." action="Add an expense" onAction={() => setTransactionModal({ type: "expense" })} />}
            </section>
            <section className={panel}><div className="mb-5 flex items-center justify-between"><div><h2 className="mb-1 text-sm font-semibold text-slate-800">Budget check-in</h2><p className="mb-0 text-[10px] text-slate-400">Your monthly spending guardrails</p></div><button className="inline-flex items-center gap-1 rounded-md border-0 bg-transparent px-2 py-1 text-[10px] font-semibold text-accent-dark hover:bg-soft-green" onClick={() => setSection("Budgets")}>See all <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></button></div>
              {monthBudgets.length ? <div className="grid gap-4">{monthBudgets.slice(0, 3).map((budget) => { const p = budgetProgress(transactions, budget, month); const state = p.percent >= 100 ? "over" : p.percent >= 80 ? "close" : "good"; return <div key={budget.id}><div className="mb-2 flex justify-between text-[10px] text-slate-600"><strong>{budget.category}</strong><span>{currency(p.spent)} of {currency(p.limit)}</span></div><div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100"><span className={`block h-full rounded-full ${state === "over" ? "bg-warn" : state === "close" ? "bg-amber-500" : "bg-accent"}`} style={{ width: `${Math.min(p.percent, 100)}%` }} /></div><div className="mt-1.5 text-[9px] text-slate-400">{p.remaining >= 0 ? `${currency(p.remaining)} left to spend` : `${currency(Math.abs(p.remaining))} over your limit`}</div></div> })}<button className="inline-flex items-center gap-1 justify-self-start rounded-md border-0 bg-transparent px-2 py-1 text-[10px] font-semibold text-accent-dark" onClick={() => setSection("Budgets")}>Manage budgets <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></button></div> : <EmptyState icon={faBullseye} title="Set a gentle limit" text="Give a spending category a monthly limit that feels right." action="Create a budget" onAction={() => setBudgetModal({})} />}
            </section>
          </div>
          <section className={`${panel} mt-3 md:mt-4`}><div className="mb-2 flex items-center justify-between"><div><h2 className="mb-1 text-sm font-semibold text-slate-800">Recent activity</h2><p className="mb-0 text-[10px] text-slate-400">The latest additions for {formatMonth(month)}</p></div><button className="inline-flex items-center gap-1 rounded-md border-0 bg-transparent px-2 py-1 text-[10px] font-semibold text-accent-dark" onClick={() => setSection("Transactions")}>All transactions <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></button></div><TransactionRows rows={monthTransactions.slice(0, 5)} compact onAdd={() => setTransactionModal({})} /></section>
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-soft-blue px-4 py-3 text-blue-800 md:items-center"><span className="text-sm text-blue"><FontAwesomeIcon icon={faWandMagicSparkles} aria-hidden="true" /></span><p className="mb-0 text-[10px] leading-5 text-slate-600"><strong className="text-slate-800">Progress, not perfection.</strong> A quick check-in is a great place to start. Your money story is yours to write.</p></div>
        </>}
        {section === "Transactions" && <section className={`${panel} min-h-80`}><div className="mb-4 flex items-center justify-between"><div><h2 className="mb-1 text-sm font-semibold text-slate-800">Your transactions</h2><p className="mb-0 text-[10px] text-slate-400">{monthTransactions.length} {monthTransactions.length === 1 ? "entry" : "entries"} in {formatMonth(month)}</p></div><button className={buttonGreen} onClick={() => setTransactionModal({})}>＋ Add transaction</button></div>
          <div className="mb-2 flex flex-wrap items-end gap-3 rounded-xl bg-slate-50 p-3"><label className="grid gap-1.5 text-[9px] text-muted">Show<select className="min-w-28 rounded-lg border border-line bg-white px-3 py-2 text-[10px] text-slate-700" value={filterType} onChange={(event) => setFilterType(event.target.value)}><option value="all">Everything</option><option value="income">Income</option><option value="expense">Expenses</option></select></label><label className="grid gap-1.5 text-[9px] text-muted">Category<select className="min-w-28 rounded-lg border border-line bg-white px-3 py-2 text-[10px] text-slate-700" value={filterCategory} onChange={(event) => setFilterCategory(event.target.value)}><option value="all">All categories</option>{[...EXPENSE_CATEGORIES, "Salary"].map((item) => <option key={item}>{item}</option>)}</select></label><span className="ml-auto pb-2 text-[9px] text-slate-400">{filteredTransactions.length} shown</span></div>
          {filteredTransactions.length ? <TransactionRows rows={filteredTransactions} onEdit={(item) => setTransactionModal(item)} onDelete={deleteTransaction} /> : <EmptyState icon={faMagnifyingGlass} title={monthTransactions.length ? "No matches this time" : "Your list is waiting"} text={monthTransactions.length ? "Try a different filter, or clear your filters to see everything." : "Add income or an expense to keep track of the little things."} action={monthTransactions.length ? undefined : "Add a transaction"} onAction={() => setTransactionModal({})} />}
        </section>}
        {section === "Budgets" && <div className="min-h-96"><div className="mb-5 mt-2 flex items-start justify-between gap-4 md:items-center"><div><h2 className="mb-1 text-xl font-semibold tracking-tight text-slate-800">Your plan, your pace.</h2><p className="mb-0 max-w-xl text-xs leading-5 text-muted">Set a monthly amount for the categories you care about. No judgment, just a helpful heads-up.</p></div><button className={`${buttonGreen} whitespace-nowrap`} disabled={!canAddBudget} onClick={() => setBudgetModal({})}><FontAwesomeIcon icon={faPlus} aria-hidden="true" /> New budget</button></div>{!canAddBudget && <p className="mb-4 text-xs text-muted">You’ve set a limit for every spending category this month.</p>}
          {monthBudgets.length ? <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{monthBudgets.map((budget) => <BudgetCard key={budget.id} budget={budget} transactions={transactions} onEdit={() => setBudgetModal(budget)} onDelete={() => deleteBudget(budget)} />)}</div> : <section className={panel}><EmptyState icon={faBullseye} title="No budgets for this month" text="Start with one category that matters to you. You can always adjust it later." action="Create your first budget" onAction={() => setBudgetModal({})} /></section>}
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-soft-blue px-4 py-3 text-blue-800"><span className="text-sm text-blue"><FontAwesomeIcon icon={faWandMagicSparkles} aria-hidden="true" /></span><p className="mb-0 text-[10px] leading-5 text-slate-600"><strong className="text-slate-800">A budget is a guide, not a rulebook.</strong> It’s here to help you notice what feels right for your life.</p></div>
        </div>}
      </div>
    </main>
    {transactionModal && <Modal title={transactionModal.id ? "Edit transaction" : "Add a transaction"} onClose={() => setTransactionModal(null)}><TransactionForm initial={transactionModal.id ? transactionModal : null} onSave={saveTransaction} onCancel={() => setTransactionModal(null)} /></Modal>}
    {budgetModal && <Modal title={budgetModal.id ? "Edit your budget" : "Create a budget"} onClose={() => setBudgetModal(null)}><BudgetForm initial={budgetModal.id ? budgetModal : null} month={month} budgets={budgets} onSave={saveBudget} onCancel={() => setBudgetModal(null)} /></Modal>}
  </div>
}
