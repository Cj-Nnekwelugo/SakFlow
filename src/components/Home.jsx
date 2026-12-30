import budgetingAtHome from "../assets/budget-check-in-at-home.jpg"
import planOnTheGo from "../assets/plan-on-the-go.jpg"
import checkInOnTheGo from "../assets/check-in-on-the-go.jpg"
import householdBudgetPlanning from "../assets/pexels-mikhail-nilov-7735784.jpg"

const previewRows = [
  { icon: "◉", name: "Monthly paycheck", category: "Income", amount: "+$4,250", tone: "mint" },
  { icon: "⌂", name: "Apartment rent", category: "Housing", amount: "−$1,450", tone: "sand" },
  { icon: "✳", name: "Market & groceries", category: "Food", amount: "−$86.40", tone: "peach" },
]

const features = [
  ["↗", "See the full picture", "Income and spending, together in one clear view. No spreadsheets required."],
  ["◈", "Make it make sense", "Group expenses into friendly categories that show where your money goes."],
  ["◎", "Set gentle guardrails", "Choose monthly limits that work for you, and see how much room is left."],
  ["▥", "Spot your patterns", "Simple charts turn everyday transactions into useful, easy-to-read insights."],
  ["⌂", "Your data stays yours", "Everything is saved right in this browser. No accounts, no servers, no surprises."],
]

export default function Home({ onOpenDashboard }) {
  return (
    <div className="landing min-h-screen">
      <header className="site-nav">
        <a className="brand" href="#top" aria-label="PocketFlow home">
          <span className="brand-mark">p</span><span>Pocket<span className="brand-light">Flow</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#features">Features</a><a href="#how-it-works">How it works</a>
        </nav>
        <button className="button button-dark nav-cta" onClick={onOpenDashboard}>Open dashboard <span aria-hidden="true">↗</span></button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> A little more clarity, every day</div>
            <h1>Your money,<br />a little more <em>in flow.</em></h1>
            <p className="hero-subtitle">A refreshingly simple way to understand your spending, make a plan, and feel good about where you’re headed.</p>
            <div className="hero-actions">
              <button className="button button-green" onClick={onOpenDashboard}>Get started — it’s free <span aria-hidden="true">→</span></button>
              <a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-trust"><span className="trust-icon">✓</span> No sign-up. Your data stays on your device.</div>
          </div>
          <div className="hero-visual" aria-label="Illustrative dashboard preview, not personal data">
            <div className="preview-glow" />
            <div className="preview-card">
              <div className="preview-top">
                <div><div className="preview-kicker">YOUR SNAPSHOT <span>·</span> NOV 2026</div><h2>A good month<br />is taking shape.</h2></div>
                <div className="preview-badge">✦ Looking steady</div>
              </div>
              <div className="preview-stats">
                <div><span>Money in</span><strong>$4,250</strong><small>↑ steady this month</small></div>
                <div><span>Money out</span><strong>$2,186</strong><small>of $3,000 planned</small></div>
              </div>
              <div className="preview-chart">
                <div className="chart-label"><span>Your spending rhythm</span><span>Nov</span></div>
                <div className="chart-bars" aria-hidden="true">{[35, 54, 43, 72, 48, 63, 42, 84, 55, 69, 45, 59, 78, 50, 67, 39, 61, 75, 44, 58, 86, 54, 71, 48].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
                <div className="chart-axis"><span>Nov 1</span><span>Nov 15</span><span>Nov 30</span></div>
              </div>
              <div className="preview-activity">
                <div className="preview-activity-title">RECENT ACTIVITY <span>Just a preview</span></div>
                {previewRows.map((row) => <div className="preview-row" key={row.name}><span className={`mini-icon ${row.tone}`}>{row.icon}</span><div className="preview-row-label"><strong>{row.name}</strong><small>{row.category}</small></div><b className={row.amount.startsWith("+") ? "income" : ""}>{row.amount}</b></div>)}
              </div>
              <div className="preview-footnote">Illustrative example · not your financial data</div>
            </div>
            <div className="floating-note"><span>✿</span><div><strong>Small steps add up</strong><small>You’re doing just fine.</small></div></div>
          </div>
        </section>

        <section className="ticker" aria-label="PocketFlow benefits"><span>LESS GUESSING</span><i>✳</i><span>MORE UNDERSTANDING</span><i>✳</i><span>YOUR PACE, YOUR PLAN</span><i>✳</i><span>ALWAYS YOURS</span></section>

        <section className="features-section section-wrap" id="features">
          <div className="section-heading">
            <div className="eyebrow">A calmer kind of money tool</div>
            <h2>Everything you need.<br /><em>Nothing you don’t.</em></h2>
            <p>Money can feel complicated. PocketFlow keeps the useful bits simple, so you can focus on what matters to you.</p>
          </div>
          <div className="feature-grid">{features.map(([icon, title, body], i) => <article className={`feature-card feature-${i + 1}`} key={title}><span className="feature-icon">{icon}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div className="steps-inner">
            <div className="eyebrow">A few little steps</div>
            <h2>Make room for <em>what matters.</em></h2>
            <div className="steps-grid">
              <article>
                <img className="step-image" src={budgetingAtHome} alt="A woman checking her phone while seated at home" loading="lazy" />
                <div className="step-copy"><span className="step-number">01</span><span className="step-icon">↗</span><h3>Add what comes in & goes out</h3><p>Log transactions as they happen, or catch up whenever you like.</p></div>
              </article>
              <article>
                <img className="step-image" src={planOnTheGo} alt="People navigating a busy city street" loading="lazy" />
                <div className="step-copy"><span className="step-number">02</span><span className="step-icon">◎</span><h3>Choose your monthly limits</h3><p>Set a budget for the categories that matter to your life.</p></div>
              </article>
              <article>
                <img className="step-image" src={checkInOnTheGo} alt="A delivery worker checking his phone during the day" loading="lazy" />
                <div className="step-copy"><span className="step-number">03</span><span className="step-icon">⌁</span><h3>See how things are going</h3><p>Check in with simple summaries that help you find your own rhythm.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="story-section section-wrap" aria-labelledby="money-conversations-title">
          <div className="story-photo-wrap">
            <img className="story-photo" src={householdBudgetPlanning} alt="A couple reviewing household finances together at home" loading="lazy" />
            <div className="story-image-tag"><span aria-hidden="true">✦</span> A clearer view, together</div>
          </div>
          <div className="story-copy">
            <div className="eyebrow">For the everyday money talks</div>
            <h2 id="money-conversations-title">A clearer picture makes room for better conversations.</h2>
            <p>Whether you’re checking in solo or planning together, PocketFlow turns everyday spending into a simple place to start.</p>
            <div className="story-points"><span>✓ No account needed</span><span>✓ Your finances stay in this browser</span></div>
            <button className="button button-green" onClick={onOpenDashboard}>Take a closer look <span aria-hidden="true">→</span></button>
          </div>
        </section>

        <section className="privacy-section section-wrap">
          <div className="privacy-icon">⌂</div>
          <div><div className="eyebrow">Private by nature</div><h2>Your money story is <em>yours alone.</em></h2><p>No account to create, no backend, and no data leaving your device. PocketFlow saves your transactions and budgets in this browser’s local storage. Clear it any time.</p></div>
          <span className="privacy-stamp">LOCAL<br />BY DESIGN</span>
        </section>

        <section className="closing-cta">
          <div className="closing-spark">✳</div>
          <div className="eyebrow">Start wherever you are</div>
          <h2>A clearer picture<br />is just a <em>small step away.</em></h2>
          <p>Free to use, easy to come back to, and always on your side.</p>
          <button className="button button-dark" onClick={onOpenDashboard}>Open your dashboard <span aria-hidden="true">→</span></button>
        </section>
      </main>
      <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">p</span><span>Pocket<span className="brand-light">Flow</span></span></a><span>Made for a little more peace of mind.</span><span>Private by design · © {new Date().getFullYear()} PocketFlow</span></footer>
    </div>
  )
}
