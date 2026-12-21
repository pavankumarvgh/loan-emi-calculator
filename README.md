1. Loan EMI Calculator

A simple, responsive Loan EMI Calculator built using **React.js** and **CSS**.

This project helps users estimate their monthly loan instalments (EMI), total interest payable, and total repayment based on their loan details.

2. Features

- Enter loan amount in Indian Rupees (₹).
- Enter annual interest rate.
- Enter loan tenure in months.
- Calculate monthly EMI instantly.
- View total interest payable.
- View total repayment amount.
- Input validation for incorrect or empty values.
- Supports zero-interest loans.
- Responsive design for desktop and mobile devices.

3. Tech Stack

- React.js
- JavaScript (ES6+)
- CSS3
- Vite

4. EMI Calculation Formula

The calculator uses the standard reducing-balance EMI formula:

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate (Annual rate / 12 / 100)
- N = Loan tenure in months

For a 0% interest rate:

EMI = Principal / Number of months

5. Getting Started

1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/loan-emi-calculator.git
```

2. Navigate to the project folder

```bash
cd loan-emi-calculator
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

Example Calculation

| Input | Value |
|---|---:|
| Loan Amount | ₹5,00,000 |
| Annual Interest Rate | 8.5% |
| Tenure | 60 months |

The calculator displays:

- Monthly EMI
- Total Interest
- Total Repayment

Validation

The application checks for:

- Empty input fields.
- Negative loan amounts.
- Invalid interest rates.
- Invalid tenure values.
- Non-integer tenure values.

Project Structure

```text
loan-emi-calculator/
├── src/
│   ├── EMICalculator.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

Note

This calculator provides an estimated EMI. Actual loan repayments may vary depending on lender policies, processing fees, and other applicable charges.

---

Built as a sample React project for the Credit Samadhaan hiring task
