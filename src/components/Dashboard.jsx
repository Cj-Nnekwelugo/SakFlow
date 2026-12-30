import { useEffect, useMemo, useState } from "react"
import {
  budgetProgress, categoryTotals, currency, EXPENSE_CATEGORIES, formatMonth,
  INCOME_CATEGORIES, monthTotals,
} from "../utils/finance"

const today = () => {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
}

function Icon({ children, className = "" }) {
  return <span className={`icon-glyph ${className}`} aria-hidden="true">{children}</span>
}

function Modal({ title, onClose, children }) {
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading"><div><span className="eyebrow">PocketFlow</span><h2 id="modal-title">{title}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close dialog">×</button></div>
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
  return <form className="form-stack" onSubmit={submit}>
    <div className="segmented-control" aria-label="Transaction type"><button type="button" className={type === "expense" ? "selected" : ""} onClick={() => { setType("expense"); setCategory("Food") }}>Expense</button><button type="button" className={type === "income" ? "selected" : ""} onClick={() => { setType("income"); setCategory("Salary") }}>Income</button></div>
    <label>Description<input autoFocus maxLength="80" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="e.g. Weekly groceries" /></label>
    <label>Amount<input type="number" min="0.01" step="0.01" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" /></label>
    <div className="form-row"><label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label></div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onCancel}>Cancel</button><button className="button button-green" type="submit">{initial ? "Save changes" : "Add transaction"}</button></div>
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
  return <form className="form-stack" onSubmit={submit}>
    <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>{available.map((item) => <option key={item}>{item}</option>)}</select></label>
    <label>Monthly limit<input type="number" min="0.01" step="0.01" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="e.g. 400" /></label>
    <p className="form-hint">This limit is for <strong>{formatMonth(month)}</strong>. You can update it any time.</p>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onCancel}>Cancel</button><button className="button button-green" type="submit">{initial ? "Save changes" : "Create budget"}</button></div>
  </form>
}

function EmptyState({ icon = "✳", title, text, action, onAction }) {
  return <div className="empty-state"><span className="empty-icon">{icon}</span><h3>{title}</h3><p>{text}</p>{action && <button className="button button-green button-small" onClick={onAction}>{action}</button>}</div>
}

function TransactionRows({ rows, onEdit, onDelete, onAdd, compact = false }) {
  if (!rows.length) return <EmptyState icon="↗" title="Nothing here just yet" text="Add a transaction to start building your money picture." action="Add a transaction" onAction={onAdd} />
  return <div className="transaction-list">{rows.map((item) => <div className="transaction-row" key={item.id}>
    <span className={`transaction-icon category-${item.category.toLowerCase()}`}>{item.type === "income" ? "↙" : ({ Food: "✳", Housing: "⌂", Transport: "↗", Health: "✚", Entertainment: "♫" }[item.category] || "◈")}</span>
    <div className="transaction-description"><strong>{item.description}</strong><span>{item.category} <i>·</i> {new Date(`${item.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
    <strong className={`transaction-amount ${item.type === "income" ? "income" : ""}`}>{item.type === "income" ? "+" : "−"}{currency(item.amount)}</strong>
    {!compact && <div className="row-actions"><button onClick={() => onEdit(item)} aria-label={`Edit ${item.description}`}>Edit</button><button onClick={() => onDelete(item)} aria-label={`Delete ${item.description}`}>Delete</button></div>}
  </div>)}</div>
}

function BudgetCard({ budget, transactions, onEdit, onDelete }) {
  const progress = budgetProgress(transactions, budget, budget.month)
  const state = progress.percent >= 100 ? "over" : progress.percent >= 80 ? "close" : "good"
  return <article className={`budget-card budget-${state}`}>
    <div className="budget-card-top"><span className={`transaction-icon category-${budget.category.toLowerCase()}`}>{({ Food: "✳", Housing: "⌂", Transport: "↗", Health: "✚", Entertainment: "♫" }[budget.category] || "◈")}</span><div className="budget-title"><strong>{budget.category}</strong><span>{currency(progress.spent)} spent</span></div><div className="budget-actions"><button className="icon-button mini" onClick={onEdit} aria-label={`Edit ${budget.category} budget`}>•••</button></div></div>
    <div className="budget-meter" role="progressbar" aria-label={`${budget.category} budget used`} aria-valuenow={Math.min(progress.percent, 100)} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${Math.min(progress.percent, 100)}%` }} /></div>
    <div className="budget-card-bottom"><span>{Math.round(progress.percent)}% used</span><strong className={state === "over" ? "warning-text" : ""}>{progress.remaining >= 0 ? `${currency(progress.remaining)} left` : `${currency(Math.abs(progress.remaining))} over`}</strong></div>
    <div className="budget-card-limit">of {currency(progress.limit)} monthly limit <button onClick={onDelete}>Remove</button></div>
  </article>
}

function MonthControl({ month, onChange }) {
  return <label className="month-control"><span className="sr-only">Choose month</span><span aria-hidden="true">▦</span><input type="month" value={month} onChange={(event) => event.target.value && onChange(event.target.value)} /></label>
}

export default function Dashboard({ transactions, setTransactions, budgets, setBudgets, onHome, onClear, storageError }) {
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
    if (window.confirm("Clear all PocketFlow transactions and budgets saved in this browser? This can’t be undone.")) {
      onClear(); setNotice("All local PocketFlow data has been cleared.")
    }
  }
  const nav = [["Dashboard", "⌂"], ["Transactions", "↗"], ["Budgets", "◎"]]
  return <div className="app-shell flex min-h-screen">
    <aside className="app-sidebar">
      <a className="brand sidebar-brand" href="#" onClick={(event) => { event.preventDefault(); onHome() }}><span className="brand-mark">p</span><span>Pocket<span className="brand-light">Flow</span></span></a>
      <div className="sidebar-label">YOUR SPACE</div>
      <nav className="side-nav" aria-label="Dashboard navigation">{nav.map(([name, icon]) => <button key={name} onClick={() => setSection(name)} className={section === name ? "active" : ""}><Icon>{icon}</Icon>{name}{name === "Transactions" && transactions.length > 0 && <span className="nav-count">{transactions.length}</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="privacy-chip"><span>⌂</span><div><strong>Private by nature</strong><small>Saved on this device</small></div></div>
        <button className="clear-data-button" onClick={clearData}>Clear all local data</button>
        <button className="back-home" onClick={onHome}>← Back to home</button>
      </div>
    </aside>
    <main className="dashboard-main">
      <header className="dashboard-topbar"><div className="mobile-brand"><a className="brand" href="#" onClick={(event) => { event.preventDefault(); onHome() }}><span className="brand-mark">p</span><span>Pocket<span className="brand-light">Flow</span></span></a></div><div className="topbar-spacer" /><span className="local-pill"><i /> Local & private</span><button className="button button-green button-small top-add" onClick={() => setTransactionModal({})}><span>＋</span> Add transaction</button></header>
      <div className="dashboard-content">
        <div className="page-heading"><div><div className="eyebrow">YOUR MONEY, IN THE MOMENT</div><h1>{section === "Dashboard" ? "A little more in flow." : section}</h1><p>{section === "Dashboard" ? "Here’s how things are looking, all in one place." : section === "Transactions" ? "Every little thing that comes in or goes out." : "A gentle plan for the things you spend on."}</p></div><MonthControl month={month} onChange={setMonth} /></div>
        {storageError && <div role="alert" className="notice-banner storage-warning">Your browser couldn’t save changes locally. Check its storage settings and try again.</div>}
        {notice && <div role="status" className="notice-banner">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss notification">×</button></div>}
        {section === "Dashboard" && <>
          <div className="summary-grid">
            <article className="summary-card income-card"><div className="summary-top"><span>Money in</span><span className="summary-icon">↙</span></div><strong>{currency(totals.income)}</strong><small>Income this month</small></article>
            <article className="summary-card expense-card"><div className="summary-top"><span>Money out</span><span className="summary-icon">↗</span></div><strong>{currency(totals.expenses)}</strong><small>Expenses this month</small></article>
            <article className="summary-card balance-card"><div className="summary-top"><span>Still in your pocket</span><span className="summary-icon">✿</span></div><strong>{currency(totals.balance)}</strong><small>{totals.balance < 0 ? "Spending is above income" : "Income minus expenses"}</small></article>
          </div>
          <div className="dashboard-columns">
            <section className="panel spending-panel"><div className="panel-heading"><div><h2>Where it’s going</h2><p>Spending by category · {formatMonth(month)}</p></div><span className="panel-icon">◈</span></div>
              {categories.length ? <div className="category-chart">{categories.slice(0, 5).map((item, index) => <div className="category-bar-row" key={item.category}><div className="category-bar-label"><span><i className={`dot-color dot-${index}`} />{item.category}</span><strong>{currency(item.amount)}</strong></div><div className="category-track"><span className={`bar-color bar-${index}`} style={{ width: `${Math.max(4, item.amount / categories[0].amount * 100)}%` }} /></div></div>)}<p className="chart-caption">A clear view of your recorded expenses this month.</p></div> : <EmptyState icon="◈" title="Your spending picture starts here" text="Add an expense and we’ll show you where it’s going." action="Add an expense" onAction={() => setTransactionModal({ type: "expense" })} />}
            </section>
            <section className="panel budget-panel"><div className="panel-heading"><div><h2>Budget check-in</h2><p>Your monthly spending guardrails</p></div><button className="panel-link" onClick={() => setSection("Budgets")}>See all <span>→</span></button></div>
              {monthBudgets.length ? <div className="mini-budget-list">{monthBudgets.slice(0, 3).map((budget) => { const p = budgetProgress(transactions, budget, month); const state = p.percent >= 100 ? "over" : p.percent >= 80 ? "close" : "good"; return <div className="mini-budget" key={budget.id}><div className="mini-budget-line"><strong>{budget.category}</strong><span>{currency(p.spent)} <i>of</i> {currency(p.limit)}</span></div><div className={`budget-meter ${state}`}><span style={{ width: `${Math.min(p.percent, 100)}%` }} /></div><div className="mini-budget-hint">{p.remaining >= 0 ? `${currency(p.remaining)} left to spend` : `${currency(Math.abs(p.remaining))} over your limit`}</div></div> })}<button className="panel-link budget-view-link" onClick={() => setSection("Budgets")}>Manage budgets <span>→</span></button></div> : <EmptyState icon="◎" title="Set a gentle limit" text="Give a spending category a monthly limit that feels right." action="Create a budget" onAction={() => setBudgetModal({})} />}
            </section>
          </div>
          <section className="panel recent-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>The latest additions for {formatMonth(month)}</p></div><button className="panel-link" onClick={() => setSection("Transactions")}>All transactions <span>→</span></button></div><TransactionRows rows={monthTransactions.slice(0, 5)} compact onAdd={() => setTransactionModal({})} onEdit={(item) => setTransactionModal(item)} onDelete={deleteTransaction} /></section>
          <div className="gentle-note"><span>✿</span><p><strong>Progress, not perfection.</strong> A quick check-in is a great place to start. Your money story is yours to write.</p></div>
        </>}
        {section === "Transactions" && <section className="panel full-panel"><div className="panel-heading"><div><h2>Your transactions</h2><p>{monthTransactions.length} {monthTransactions.length === 1 ? "entry" : "entries"} in {formatMonth(month)}</p></div><button className="button button-green button-small" onClick={() => setTransactionModal({})}>＋ Add transaction</button></div>
          <div className="filter-row"><label>Show<select value={filterType} onChange={(event) => setFilterType(event.target.value)}><option value="all">Everything</option><option value="income">Income</option><option value="expense">Expenses</option></select></label><label>Category<select value={filterCategory} onChange={(event) => setFilterCategory(event.target.value)}><option value="all">All categories</option>{[...EXPENSE_CATEGORIES, "Salary"].map((item) => <option key={item}>{item}</option>)}</select></label><span className="filter-result">{filteredTransactions.length} shown</span></div>
          {filteredTransactions.length ? <TransactionRows rows={filteredTransactions} onEdit={(item) => setTransactionModal(item)} onDelete={deleteTransaction} /> : <EmptyState icon="⌕" title={monthTransactions.length ? "No matches this time" : "Your list is waiting"} text={monthTransactions.length ? "Try a different filter, or clear your filters to see everything." : "Add income or an expense to keep track of the little things."} action={monthTransactions.length ? undefined : "Add a transaction"} onAction={() => setTransactionModal({})} />}
        </section>}
        {section === "Budgets" && <div className="budgets-view"><div className="budget-intro"><div><h2>Your plan, your pace.</h2><p>Set a monthly amount for the categories you care about. No judgment, just a helpful heads-up.</p></div><button className="button button-green button-small" disabled={!canAddBudget} onClick={() => setBudgetModal({})}>＋ New budget</button></div>{!canAddBudget && <p className="all-budgets-note">You’ve set a limit for every spending category this month.</p>}
          {monthBudgets.length ? <div className="budget-grid">{monthBudgets.map((budget) => <BudgetCard key={budget.id} budget={budget} transactions={transactions} onEdit={() => setBudgetModal(budget)} onDelete={() => deleteBudget(budget)} />)}</div> : <section className="panel budget-empty-panel"><EmptyState icon="◎" title="No budgets for this month" text="Start with one category that matters to you. You can always adjust it later." action="Create your first budget" onAction={() => setBudgetModal({})} /></section>}
          <div className="budget-tip"><span>✳</span><p><strong>A budget is a guide, not a rulebook.</strong> It’s here to help you notice what feels right for your life.</p></div>
        </div>}
      </div>
    </main>
    {transactionModal && <Modal title={transactionModal.id ? "Edit transaction" : "Add a transaction"} onClose={() => setTransactionModal(null)}><TransactionForm initial={transactionModal.id ? transactionModal : null} onSave={saveTransaction} onCancel={() => setTransactionModal(null)} /></Modal>}
    {budgetModal && <Modal title={budgetModal.id ? "Edit your budget" : "Create a budget"} onClose={() => setBudgetModal(null)}><BudgetForm initial={budgetModal.id ? budgetModal : null} month={month} budgets={budgets} onSave={saveBudget} onCancel={() => setBudgetModal(null)} /></Modal>}
  </div>
}
