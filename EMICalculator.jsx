import { useMemo, useState } from "react";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateLoan(principal, annualRate, months) {
  const monthlyRate = annualRate / 1200;
  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1);

  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export default function EMICalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("60");

  const parsed = {
    amount: Number(amount),
    rate: Number(rate),
    tenure: Number(tenure),
  };

  const errors = {
    amount:
      amount.trim() === "" || !Number.isFinite(parsed.amount) || parsed.amount <= 0
        ? "Enter a loan amount greater than ₹0."
        : "",
    rate:
      rate.trim() === "" ||
      !Number.isFinite(parsed.rate) ||
      parsed.rate < 0 ||
      parsed.rate > 100
        ? "Enter an annual rate between 0% and 100%."
        : "",
    tenure:
      tenure.trim() === "" ||
      !Number.isFinite(parsed.tenure) ||
      !Number.isInteger(parsed.tenure) ||
      parsed.tenure < 1 ||
      parsed.tenure > 600
        ? "Enter a whole number of months (1–600)."
        : "",
  };

  const hasErrors = Object.values(errors).some(Boolean);
  const result = useMemo(() => {
    if (hasErrors) return null;
    return calculateLoan(parsed.amount, parsed.rate, parsed.tenure);
  }, [amount, rate, tenure, hasErrors]);

  const principalShare = result ? (parsed.amount / result.totalPayment) * 100 : 0;

  return (
    <main className="page-shell">
      <section className="calculator" aria-labelledby="page-title">
        <header className="intro">
          <div className="eyebrow">PLAN YOUR REPAYMENTS</div>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p>Estimate your monthly instalment and understand the total cost of your loan.</p>
        </header>

        <div className="calculator-grid">
          <section className="inputs" aria-label="Loan details">
            <div className="field">
              <label htmlFor="amount">Loan amount</label>
              <div className="input-wrap">
                <span aria-hidden="true">₹</span>
                <input
                  id="amount"
                  type="number"
                  min="1"
                  step="1000"
                  inputMode="numeric"
                  value={amount}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? "amount-error" : undefined}
                  onChange={(event) => setAmount(event.target.value)}
                />
              </div>
              {errors.amount && <small id="amount-error" className="error">{errors.amount}</small>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate</label>
              <div className="input-wrap">
                <input
                  id="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  inputMode="decimal"
                  value={rate}
                  aria-invalid={Boolean(errors.rate)}
                  aria-describedby={errors.rate ? "rate-error" : undefined}
                  onChange={(event) => setRate(event.target.value)}
                />
                <span aria-hidden="true">%</span>
              </div>
              {errors.rate && <small id="rate-error" className="error">{errors.rate}</small>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure</label>
              <div className="input-wrap">
                <input
                  id="tenure"
                  type="number"
                  min="1"
                  max="600"
                  step="1"
                  inputMode="numeric"
                  value={tenure}
                  aria-invalid={Boolean(errors.tenure)}
                  aria-describedby={errors.tenure ? "tenure-error" : undefined}
                  onChange={(event) => setTenure(event.target.value)}
                />
                <span>months</span>
              </div>
              {errors.tenure && <small id="tenure-error" className="error">{errors.tenure}</small>}
            </div>

            <p className="helper">Tenure can be entered in months. For example, 5 years = 60 months.</p>
          </section>

          <section className="results" aria-live="polite" aria-label="EMI estimate">
            <div className="result-label">YOUR MONTHLY EMI</div>
            {result ? (
              <>
                <div className="emi-value">{money.format(result.emi)}</div>
                <div className="rule" />
                <div className="result-row">
                  <span>Principal amount</span>
                  <strong>{money.format(parsed.amount)}</strong>
                </div>
                <div className="result-row">
                  <span>Total interest</span>
                  <strong>{money.format(result.totalInterest)}</strong>
                </div>
                <div className="result-row total-row">
                  <span>Total repayment</span>
                  <strong>{money.format(result.totalPayment)}</strong>
                </div>
                <div className="split-bar" aria-label={`Principal ${principalShare.toFixed(1)}%, interest ${(100-principalShare).toFixed(1)}%`}>
                  <span style={{ width: `${principalShare}%` }} />
                </div>
                <div className="legend">
                  <span><i className="principal-dot" /> Principal</span>
                  <span><i className="interest-dot" /> Interest</span>
                </div>
              </>
            ) : (
              <div className="empty-state">Enter valid loan details to see your EMI estimate.</div>
            )}
          </section>
        </div>

        <footer>
          <span>Estimate only</span>
          <p>Actual instalments may differ based on lender terms, fees, and rounding.</p>
        </footer>
      </section>
    </main>
  );
}
