import { motion, useReducedMotion } from "motion/react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowDown, faArrowRight, faArrowTrendUp, faArrowUpRightFromSquare, faBullseye,
  faCartShopping, faChartColumn, faChartLine, faCheck, faCircleCheck, faHouse, faLock,
  faSeedling, faShieldHalved, faSliders, faStar, faTags, faWallet,
} from "@fortawesome/free-solid-svg-icons"
import budgetingAtHome from "../assets/budget-check-in-at-home.jpg"
import planOnTheGo from "../assets/plan-on-the-go.jpg"
import checkInOnTheGo from "../assets/check-in-on-the-go.jpg"
import householdBudgetPlanning from "../assets/pexels-mikhail-nilov-7735784.jpg"
import sakflowLogo from "../assets/sakflow-logo.PNG"

const previewRows = [
  { icon: faWallet, name: "Monthly paycheck", category: "Income", amount: "+$4,250", tone: "mint" },
  { icon: faHouse, name: "Apartment rent", category: "Housing", amount: "−$1,450", tone: "sand" },
  { icon: faCartShopping, name: "Market & groceries", category: "Food", amount: "−$86.40", tone: "peach" },
]

const features = [
  [faArrowTrendUp, "See the full picture", "Income and spending, together in one clear view. No spreadsheets required."],
  [faTags, "Make it make sense", "Group expenses into friendly categories that show where your money goes."],
  [faSliders, "Set gentle guardrails", "Choose monthly limits that work for you, and see how much room is left."],
  [faChartColumn, "Spot your patterns", "Simple charts turn everyday transactions into useful, easy-to-read insights."],
  [faShieldHalved, "Your data stays yours", "Everything is saved right in this browser. No accounts, no servers, no surprises."],
]

export default function Home({ onOpenDashboard }) {
  const reduceMotion = useReducedMotion()
  return (
    <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
      <motion.header className="sticky top-0 z-30 mx-auto flex h-20 w-full max-w-6xl items-center justify-between bg-canvas/80 px-5 backdrop-blur-md md:px-6" initial={reduceMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}>
        <a className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight" href="#top" aria-label="SakFlow home">
          <img className="h-8 w-8 object-contain" src={sakflowLogo} alt="" />
          <span>Sak<span className="font-normal text-muted">Flow</span></span>
        </a>
        <nav className="hidden items-center gap-1 text-sm text-muted md:flex" aria-label="Main navigation">
          <a className="rounded-full px-4 py-2 transition hover:bg-white hover:text-accent-dark" href="#features">Features</a>
          <a className="rounded-full px-4 py-2 transition hover:bg-white hover:text-accent-dark" href="#how-it-works">How it works</a>
        </nav>
        <motion.button whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 20 }} className="inline-flex items-center gap-2 rounded-lg bg-ink px-3 py-2.5 text-[10px] font-semibold text-white transition hover:bg-slate-700 md:px-4 md:text-xs" onClick={onOpenDashboard}>Open dashboard <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" /></motion.button>
      </motion.header>

      <main id="top">
        <section className="mx-auto grid min-h-[530px] w-full max-w-6xl grid-cols-1 items-center gap-2 px-5 py-10 md:grid-cols-2 md:gap-8 md:px-6">
          <motion.div className="relative z-10 pb-5" initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.08, ease: "easeOut" }}>
            <div className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.15em] text-accent-dark"><span className="h-2 w-2 rounded-full bg-accent ring-4 ring-emerald-100" /> A little more clarity, every day</div>
            <h1 className="mb-5 mt-5 text-[clamp(3.4rem,14vw,5.25rem)] font-semibold leading-[.99] tracking-[-.065em] md:mt-6 md:text-[clamp(3.5rem,6vw,5.25rem)]">Your money,<br />a little more <em className="not-italic text-accent-dark">in flow.</em></h1>
            <p className="mb-7 max-w-md text-sm leading-7 text-muted md:text-base">A refreshingly simple way to understand your spending, make a plan, and feel good about where you’re headed.</p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <motion.button whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-accent px-5 py-3.5 text-xs font-semibold text-white shadow-md shadow-emerald-900/10 transition hover:bg-accent-dark sm:w-auto" onClick={onOpenDashboard}>Get started — it’s free <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></motion.button>
              <a className="text-xs font-semibold text-slate-600 transition hover:text-accent-dark" href="#how-it-works">See how it works <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" /></a>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-muted"><span className="grid h-5 w-5 place-items-center rounded-full bg-soft-green text-xs font-bold text-accent-dark"><FontAwesomeIcon icon={faCheck} aria-hidden="true" /></span> No sign-up. Your data stays on your device.</div>
          </motion.div>
          <div className="relative flex min-h-0 items-center justify-center px-2 py-8 md:min-h-[500px] md:px-0 md:py-0" aria-label="Illustrative dashboard preview, not personal data">
            <div className="absolute h-4/5 w-[95%] rounded-full bg-sky-100/70 md:h-96 md:w-96" />
            <motion.div className="relative z-10 w-full max-w-lg rounded-2xl border border-line bg-white p-4 shadow-xl shadow-slate-900/10 md:p-6" initial={reduceMotion ? false : { opacity: 0, y: 25, scale: 0.98 }} animate={reduceMotion ? undefined : { opacity: 1, y: [0, -6, 0], scale: 1 }} transition={reduceMotion ? { duration: 0 } : { opacity: { duration: 0.7, delay: 0.15 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.9 }, scale: { duration: 0.7, delay: 0.15 } }} whileHover={reduceMotion ? undefined : { y: -9, transition: { duration: 0.25 } }}>
              <div className="flex items-start justify-between">
                <div><div className="text-[9px] font-bold tracking-[.13em] text-slate-400">YOUR SNAPSHOT <span className="px-1 text-accent">·</span> NOV 2026</div><h2 className="mb-0 mt-2.5 text-2xl font-semibold leading-tight tracking-tight">A good month<br />is taking shape.</h2></div>
                <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-soft-green px-2 py-1.5 text-[8px] font-semibold text-accent-dark md:px-3 md:py-2 md:text-[9px]"><FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" /> Looking steady</div>
              </div>
              <div className="grid grid-cols-2 gap-2 py-5 md:gap-3">
                <div className="grid gap-1 rounded-xl bg-slate-50 p-2.5 md:p-3"><span className="text-[9px] text-muted">Money in</span><strong className="text-xl font-semibold">$4,250</strong><small className="flex items-center gap-1 text-[8px] text-accent-dark"><FontAwesomeIcon icon={faArrowTrendUp} aria-hidden="true" /> steady this month</small></div>
                <div className="grid gap-1 rounded-xl bg-slate-50 p-2.5 md:p-3"><span className="text-[9px] text-muted">Money out</span><strong className="text-xl font-semibold">$2,186</strong><small className="text-[8px] text-accent-dark">of $3,000 planned</small></div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="flex justify-between text-[9px] font-semibold text-slate-600"><span>Your spending rhythm</span><span className="font-normal text-slate-400">Nov</span></div>
                <div className="flex h-14 items-end justify-between gap-1 border-b border-line px-1 pb-1 pt-2" aria-hidden="true">{[35,54,43,72,48,63,42,84,55,69,45,59,78,50,67,39,61,75,44,58,86,54,71,48].map((height, i) => <motion.i key={i} initial={reduceMotion ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.2 + i * 0.025, ease: "easeOut" }} className={`block min-h-1 flex-1 origin-bottom rounded-t-sm ${i % 4 === 0 ? "bg-emerald-200" : i % 5 === 2 ? "bg-blue-400" : "bg-accent/70"}`} style={{ height: `${height}%` }} />)}</div>
                <div className="mt-1 flex justify-between text-[8px] text-slate-400"><span>Nov 1</span><span>Nov 15</span><span>Nov 30</span></div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between border-b border-line pb-2 text-[8px] font-bold tracking-widest text-slate-500">RECENT ACTIVITY <span className="font-normal normal-case tracking-normal text-slate-400">Just a preview</span></div>
                {previewRows.map((row) => <div className="flex items-center gap-2 border-b border-slate-100 py-2" key={row.name}><span className={`grid h-7 w-7 flex-none place-items-center rounded-lg text-xs ${row.tone === "mint" ? "bg-soft-green text-accent-dark" : row.tone === "sand" ? "bg-amber-50 text-amber-700" : "bg-orange-50 text-orange-700"}`}><FontAwesomeIcon icon={row.icon} aria-hidden="true" /></span><div className="grid flex-1 gap-0.5"><strong className="text-[9px] font-semibold text-slate-700">{row.name}</strong><small className="text-[8px] text-slate-400">{row.category}</small></div><b className={`text-[9px] ${row.amount.startsWith("+") ? "text-accent-dark" : "text-slate-600"}`}>{row.amount}</b></div>)}
              </div>
              <div className="mt-1 border-t border-line pt-2 text-center text-[8px] text-slate-400">Illustrative example · not your financial data</div>
            </motion.div>
            <motion.div className="absolute -bottom-1 right-0 z-20 flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 shadow-lg" animate={reduceMotion ? undefined : { y: [0, -5, 0], rotate: [-2, -1, -2] }} transition={reduceMotion ? undefined : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}><span className="grid h-8 w-8 place-items-center rounded-full bg-soft-green text-sm text-accent-dark"><FontAwesomeIcon icon={faSeedling} aria-hidden="true" /></span><div className="grid gap-0.5"><strong className="text-[9px] text-slate-700">Small steps add up</strong><small className="text-[8px] text-muted">You’re doing just fine.</small></div></motion.div>
          </div>
        </section>

        <section className="flex min-h-12 items-center justify-center gap-3 border-y border-line px-2 text-[7px] font-bold tracking-wide text-slate-500 md:min-h-14 md:justify-between md:px-8 md:text-[9px] md:tracking-[.13em]" aria-label="SakFlow benefits"><span>LESS GUESSING</span><FontAwesomeIcon className="text-accent" icon={faStar} aria-hidden="true" /><span>MORE UNDERSTANDING</span><FontAwesomeIcon className="text-accent" icon={faStar} aria-hidden="true" /><span className="hidden md:inline">YOUR PACE, YOUR PLAN</span><FontAwesomeIcon className="hidden text-accent md:inline" icon={faStar} aria-hidden="true" /><span className="hidden md:inline">ALWAYS YOURS</span></section>

        <section className="mx-auto w-full max-w-5xl px-6 py-16 md:py-24" id="features">
          <div className="mb-10 max-w-xl">
            <div className="text-[10px] font-bold uppercase tracking-[.15em] text-accent-dark">A calmer kind of money tool</div>
            <h2 className="my-3 text-4xl font-semibold leading-tight tracking-[-.05em] md:text-[2.7rem]">Everything you need.<br /><em className="not-italic text-accent-dark">Nothing you don’t.</em></h2>
            <p className="max-w-md text-sm leading-7 text-muted">Money can feel complicated. SakFlow keeps the useful bits simple, so you can focus on what matters to you.</p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-6 md:gap-4">{features.map(([icon, title, body], i) =>
            <motion.article initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : i * 0.07, ease: "easeOut" }} whileHover={reduceMotion ? undefined : { y: -6, scale: 1.015, transition: { type: "spring", stiffness: 320, damping: 22 } }} className={`min-h-44 rounded-2xl border border-line bg-white p-4 transition duration-200 hover:border-emerald-200 hover:shadow-lg md:col-span-2 md:min-h-48 md:p-6 ${i === 3 ? "md:col-start-2" : ""} ${i === 4 ? "col-span-2 md:col-span-2" : ""}`} key={title}><span className="grid h-9 w-9 place-items-center rounded-xl bg-soft-green text-sm text-accent-dark"><FontAwesomeIcon icon={icon} aria-hidden="true" /></span><h3 className="mb-2 mt-4 text-sm font-semibold tracking-tight text-slate-800">{title}</h3><p className="mb-0 max-w-60 text-xs leading-5 text-muted">{body}</p></motion.article>)}</div>
        </section>

        <section className="bg-white px-5 py-14 md:px-6 md:py-20" id="how-it-works">
          <div className="mx-auto max-w-5xl">
            <div className="text-[10px] font-bold uppercase tracking-[.15em] text-accent-dark">A few little steps</div>
            <h2 className="mb-10 mt-3 text-4xl font-semibold leading-tight tracking-[-.05em] md:text-[2.7rem]">Make room for <em className="not-italic text-accent-dark">what matters.</em></h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-10">
              <motion.article initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.45 }} whileHover={reduceMotion ? undefined : { y: -6, transition: { type: "spring", stiffness: 320, damping: 22 } }} className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl">
                <img className="h-40 w-full object-cover" src={budgetingAtHome} alt="A woman checking her phone while seated at home" loading="lazy" />
                <div className="min-h-44 p-5"><span className="text-[10px] font-bold tracking-widest text-slate-400">01</span><FontAwesomeIcon className="float-right text-lg text-blue" icon={faArrowRight} aria-hidden="true" /><h3 className="mb-2 mt-4 text-base font-semibold tracking-tight text-slate-800 md:mt-7">Add what comes in & goes out</h3><p className="mb-0 max-w-64 text-xs leading-6 text-muted">Log transactions as they happen, or catch up whenever you like.</p></div>
              </motion.article>
              <motion.article initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.08 }} whileHover={reduceMotion ? undefined : { y: -6, transition: { type: "spring", stiffness: 320, damping: 22 } }} className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl">
                <img className="h-40 w-full object-cover" src={planOnTheGo} alt="People navigating a busy city street" loading="lazy" />
                <div className="min-h-44 p-5"><span className="text-[10px] font-bold tracking-widest text-slate-400">02</span><FontAwesomeIcon className="float-right text-lg text-blue" icon={faBullseye} aria-hidden="true" /><h3 className="mb-2 mt-4 text-base font-semibold tracking-tight text-slate-800 md:mt-7">Choose your monthly limits</h3><p className="mb-0 max-w-64 text-xs leading-6 text-muted">Set a budget for the categories that matter to your life.</p></div>
              </motion.article>
              <motion.article initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.16 }} whileHover={reduceMotion ? undefined : { y: -6, transition: { type: "spring", stiffness: 320, damping: 22 } }} className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl">
                <img className="h-40 w-full object-cover" src={checkInOnTheGo} alt="A delivery worker checking his phone during the day" loading="lazy" />
                <div className="min-h-44 p-5"><span className="text-[10px] font-bold tracking-widest text-slate-400">03</span><FontAwesomeIcon className="float-right text-lg text-blue" icon={faChartLine} aria-hidden="true" /><h3 className="mb-2 mt-4 text-base font-semibold tracking-tight text-slate-800 md:mt-7">See how things are going</h3><p className="mb-0 max-w-64 text-xs leading-6 text-muted">Check in with simple summaries that help you find your own rhythm.</p></div>
              </motion.article>
            </div>
          </div>
        </section>

        <section className="mx-auto my-12 grid w-full max-w-5xl grid-cols-1 items-center gap-7 px-6 md:my-20 md:grid-cols-2 md:gap-12" aria-labelledby="money-conversations-title">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-xl">
            <img className="aspect-[4/3] w-full object-cover" src={householdBudgetPlanning} alt="A couple reviewing household finances together at home" loading="lazy" />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-[10px] font-semibold text-slate-700 shadow-lg"><FontAwesomeIcon icon={faStar} aria-hidden="true" className="text-accent" /> A clearer view, together</div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[.15em] text-accent-dark">For the everyday money talks</div>
            <h2 id="money-conversations-title" className="mb-4 mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">A clearer picture makes room for better conversations.</h2>
            <p className="mb-5 max-w-lg text-sm leading-7 text-muted">Whether you’re checking in solo or planning together, SakFlow turns everyday spending into a simple place to start.</p>
            <div className="mb-6 grid gap-2 text-xs font-medium text-slate-600"><span><FontAwesomeIcon icon={faCheck} className="mr-2 text-accent-dark" aria-hidden="true" />No account needed</span><span><FontAwesomeIcon icon={faCheck} className="mr-2 text-accent-dark" aria-hidden="true" />Your finances stay in this browser</span></div>
            <motion.button whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className="inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-dark" onClick={onOpenDashboard}>Take a closer look <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></motion.button>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-5xl grid-cols-[48px_1fr] items-center gap-4 px-6 py-14 md:min-h-80 md:grid-cols-[80px_1fr_100px] md:gap-6 md:py-16">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-soft-blue text-lg text-blue md:h-14 md:w-14 md:rounded-2xl md:text-xl"><FontAwesomeIcon icon={faLock} aria-hidden="true" /></div>
          <div><div className="text-[10px] font-bold uppercase tracking-[.15em] text-accent-dark">Private by nature</div><h2 className="my-3 text-3xl font-semibold leading-tight tracking-[-.05em]">Your money story is <em className="not-italic text-accent-dark">yours alone.</em></h2><p className="mb-0 max-w-xl text-[11px] leading-6 text-muted md:text-xs">No account to create, no backend, and no data leaving your device. SakFlow saves your transactions and budgets in this browser’s local storage. Clear it any time.</p></div>
          <span className="hidden h-24 w-24 rotate-6 place-items-center rounded-full border border-blue-200 text-center text-[9px] leading-4 tracking-widest text-blue-700 md:grid">LOCAL<br />BY DESIGN</span>
        </section>

        <section className="bg-sky-50 px-5 py-14 text-center md:px-6 md:py-16">
          <div className="mb-3 text-lg text-blue"><FontAwesomeIcon icon={faStar} aria-hidden="true" /></div>
          <div className="text-[10px] font-bold uppercase tracking-[.15em] text-accent-dark">Start wherever you are</div>
          <h2 className="my-3 text-4xl font-semibold leading-tight tracking-[-.05em] md:text-[2.7rem]">A clearer picture<br />is just a <em className="not-italic text-accent-dark">small step away.</em></h2>
          <p className="mb-6 text-xs text-muted">Free to use, easy to come back to, and always on your side.</p>
          <motion.button whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }} whileTap={reduceMotion ? undefined : { scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className="inline-flex items-center gap-3 rounded-lg bg-ink px-5 py-3 text-xs font-semibold text-white transition hover:bg-slate-700" onClick={onOpenDashboard}>Open your dashboard <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" /></motion.button>
        </section>
      </main>
      <footer className="mx-auto flex min-h-20 w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-[8px] text-slate-400 md:flex-nowrap md:px-6 md:text-[10px]"><a className="inline-flex items-center gap-2 text-base font-bold text-ink" href="#top"><img className="h-7 w-7 object-contain" src={sakflowLogo} alt="" /><span>Sak<span className="font-normal text-muted">Flow</span></span></a><span className="hidden md:inline"></span><span> &copy; {new Date().getFullYear()} SakFlow All rights reserved. designed by <a className="text-ink hover:text-accent-dark" href="https://cjnnekwelugo.vercel.app/" target="_blank" rel="noopener noreferrer">CJ</a></span></footer>
    </div>
  )
}
