import React, { useMemo, useState } from 'react';

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(Number.isFinite(value) ? value : 0);


function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <a href="#home" className="brand" aria-label="Credit Samadhaan home">
        <span className="brand-mark"><span>CS</span></span>
        <span className="brand-text">credit <strong>samadhaan</strong><small>WE FIX CREDIT SCORE</small></span>
      </a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#calculator" onClick={() => setMenuOpen(false)}>EMI Calculator</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a className="nav-cta" href="#calculator" onClick={() => setMenuOpen(false)}>Calculate EMI <span>↗</span></a>
      </nav>
    </header>
  );
}


function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> SMART FINANCIAL PLANNING</div>
        <h1>Plan your future.<br /><span>Know your EMI.</span></h1>
        <p>Make confident borrowing decisions. Calculate your monthly payments and understand the true cost of your loan.</p>
        <a href="#calculator" className="hero-link">Calculate your EMI <span>↓</span></a>
      </div>
      <div className="hero-art" aria-label="Illustration of loan planning and savings">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="art-card back-card"><span className="mini-label">YOUR FINANCIAL PLAN</span><div className="back-lines"><i/><i/><i/></div><div className="back-chart"><b/><b/><b/><b/><b/><b/></div></div>
        <div className="art-card front-card"><div className="card-top"><span className="coin-icon">₹</span><span className="card-chip">SMART<br/>PLANNING</span></div><div className="art-amount">₹ 5,00,000</div><div className="art-caption">Loan amount</div><div className="art-progress"><span/></div><div className="art-bottom"><span>Monthly plan</span><strong>On track ✓</strong></div></div>
        <div className="floating-coin coin-one">₹</div><div className="floating-coin coin-two">↗</div><div className="floating-pill"><span className="check">✓</span> Clear. Simple. Calculated.</div>
      </div>
    </section>
  );
}


function Donut({ principal, interest }) {
  const total = principal + interest;
  const principalPercent = total > 0 ? Math.min(100, (principal / total) * 100) : 100;
  return (
    <div className="chart-wrap">
      <div className="donut" style={{ '--principal': `${principalPercent}%` }}>
        <div className="donut-hole"><span>Loan cost</span><strong>{money(total)}</strong></div>
      </div>
      <div className="legend">
        <div><span className="legend-dot principal-dot"/><span>Principal</span><strong>{money(principal)}</strong></div>
        <div><span className="legend-dot interest-dot"/><span>Interest</span><strong>{money(interest)}</strong></div>
      </div>
    </div>
  );
}


function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10.5');
  const [tenure, setTenure] = useState('5');
  const [tenureUnit, setTenureUnit] = useState('years');
  const [touched, setTouched] = useState(false);
  const months = Number(tenure) * (tenureUnit === 'years' ? 12 : 1);
  const p = Number(amount), annual = Number(rate);
  const errors = {
    amount: amount.trim() === '' ? 'Enter a loan amount.' : (!Number.isFinite(p) || p <= 0 ? 'Loan amount must be greater than ₹0.' : ''),
    rate: rate.trim() === '' ? 'Enter an interest rate.' : (!Number.isFinite(annual) || annual < 0 ? 'Rate cannot be negative.' : ''),
    tenure: tenure.trim() === '' ? 'Enter your loan tenure.' : (!Number.isFinite(months) || months <= 0 || months > 1200 ? 'Tenure must be between 1 and 1,200 months.' : ''),
  };
  const valid = !errors.amount && !errors.rate && !errors.tenure;
  const result = useMemo(() => {
    if (!valid) return { emi: 0, interest: 0, total: 0 };
    const r = annual / 1200;
    const emi = r === 0 ? p / months : p * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
    const total = emi * months;
    return { emi, total, interest: total - p };
  }, [p, annual, months, valid]);
  const reset = () => { setAmount(''); setRate(''); setTenure(''); setTenureUnit('years'); setTouched(true); };
  const showError = (key) => touched && errors[key];
  const update = (setter) => (e) => { setter(e.target.value); setTouched(true); };
  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <section className="calculator-section" id="calculator">
          <div className="section-heading">
            <div className="eyebrow"><span className="eyebrow-dot" /> EMI CALCULATOR</div>
            <h2>Make your loan <span>easy to understand.</span></h2>
            <p>Adjust the details below to see your monthly EMI in real time.</p>
          </div>
          <div className="calculator-card">
            <div className="input-panel">
              <div className="panel-heading"><div><h3>Loan details</h3><p>Enter your loan information</p></div><span className="panel-icon">✎</span></div>
              <div className="field-group">
                <label htmlFor="loanAmount">Loan amount</label>
                <div className="input-shell"><span className="prefix">₹</span><input id="loanAmount" type="number" min="1" step="1000" value={amount} onChange={update(setAmount)} placeholder="e.g. 500000" /><span className="suffix">INR</span></div>
                {showError('amount') && <p className="error-msg">{errors.amount}</p>}
              </div>
              <div className="field-group">
                <label htmlFor="interestRate">Annual interest rate</label>
                <div className="input-shell"><input id="interestRate" type="number" min="0" step="0.01" value={rate} onChange={update(setRate)} placeholder="e.g. 10.5" /><span className="suffix">% p.a.</span></div>
                {showError('rate') && <p className="error-msg">{errors.rate}</p>}
              </div>
              <div className="field-group">
                <label htmlFor="tenure">Loan tenure</label>
                <div className="input-shell tenure-shell"><input id="tenure" type="number" min="1" value={tenure} onChange={update(setTenure)} placeholder="e.g. 5" /><div className="unit-switch"><button type="button" className={tenureUnit === 'years' ? 'active' : ''} onClick={() => setTenureUnit('years')}>Years</button><button type="button" className={tenureUnit === 'months' ? 'active' : ''} onClick={() => setTenureUnit('months')}>Months</button></div></div>
                {showError('tenure') && <p className="error-msg">{errors.tenure}</p>}
              </div>
              <div className="input-footnote"><span className="info-icon">i</span> Your estimate updates automatically as you change the values.</div>
              <button className="reset-button" type="button" onClick={reset}>↻ Reset calculator</button>
            </div>
            <div className="result-panel">
              <div className="result-top"><span className="result-label">YOUR MONTHLY EMI</span><span className="result-status"><i/> Live estimate</span></div>
              <div className="emi-value">{valid ? money(result.emi) : '—'}</div>
              <div className="result-sub">Per month <span>·</span> {valid ? `${months.toLocaleString('en-IN')} installments` : 'Enter valid details'}</div>
              <div className="result-divider"/>
              <div className="metrics-grid">
                <div className="metric"><span className="metric-icon principal-icon">₹</span><div><small>Principal amount</small><strong>{valid ? money(p) : '—'}</strong></div></div>
                <div className="metric"><span className="metric-icon interest-icon">↗</span><div><small>Total interest</small><strong>{valid ? money(result.interest) : '—'}</strong></div></div>
              </div>
              <div className="total-repay"><span>Total repayment</span><strong>{valid ? money(result.total) : '—'}</strong></div>
              <div className="chart-heading"><h4>Repayment breakdown</h4><span>Principal vs. interest</span></div>
              {valid ? <Donut principal={p} interest={Math.max(0, result.interest)} /> : <div className="chart-placeholder">Enter valid loan details to view breakdown.</div>}
            </div>
          </div>
          <p className="secure-note"><span>♧</span> Calculations are private and happen right in your browser.</p>
        </section>
        <section className="about-strip" id="about"><div className="about-icon">CS</div><div><h3>Financial clarity starts here.</h3><p>Simple tools to help you make more confident financial decisions.</p></div><span className="about-arrow">↗</span></section>
      </main>
      <footer className="footer"><div className="footer-brand">Credit Samadhaan <span>— We Fix Credit Score</span></div><p>EMI values are estimates and may vary depending on lender terms and applicable charges.</p><span className="copyright">© {new Date().getFullYear()} Credit Samadhaan</span></footer>
    </div>
  );
}
export default App;
