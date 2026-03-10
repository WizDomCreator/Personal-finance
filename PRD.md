# PRD: Simple Personal Finance Web App

## Overview

A lightweight, client-side personal finance web application that helps individuals track their income and expenses without requiring an account or backend server. All data is stored locally in the browser.

---

## Problem Statement

Most personal finance tools are overly complex, require account creation, or sync to external services. Users who just want a quick way to track where their money goes have no simple, no-friction option.

---

## Goals

- Allow users to log income and expense transactions in under 10 seconds
- Give users an instant snapshot of their monthly financial health
- Require zero setup — open the app and start using it
- Work entirely in the browser with no backend

---

## Non-Goals

- User authentication or accounts
- Multi-device sync
- Bank integration or CSV import/export
- Budgeting or savings goal features
- Charts or data visualizations
- Recurring/scheduled transactions
- Multi-currency support
- Custom category management

---

## Features

### 1. Dashboard

The main screen shown on app load.

| Element | Description |
|---|---|
| Current Balance | All-time total income minus all-time total expenses |
| Monthly Income | Sum of income transactions for the current calendar month |
| Monthly Expenses | Sum of expense transactions for the current calendar month |
| Recent Transactions | A list of the 10 most recent transactions (all time) |

### 2. Add Transaction

A simple form to log a new transaction.

| Field | Type | Required | Notes |
|---|---|---|---|
| Type | Toggle (Income / Expense) | Yes | Defaults to Expense |
| Amount | Number input | Yes | Positive numbers only, 2 decimal places |
| Category | Dropdown (fixed list) | Yes | See category list below |
| Date | Date picker | Yes | Defaults to today |
| Note | Text input | No | Short description, max 100 characters |

### 3. Transaction List

A full list of all transactions, sorted by date (newest first).

- Each row shows: date, category, note (if any), amount (color-coded green for income, red for expense)
- Each row has a **Delete** button with a confirmation prompt
- No editing — delete and re-add if correction needed

### 4. Categories (Fixed List)

**Expense Categories**
- Food & Dining
- Transport
- Housing
- Utilities
- Entertainment
- Healthcare
- Shopping
- Other

**Income Categories**
- Salary
- Freelance
- Investment
- Gift
- Other

---

## Technical Specifications

| Concern | Decision | Rationale |
|---|---|---|
| Tech Stack | HTML, CSS, Vanilla JavaScript | No build step, no dependencies, runs anywhere |
| Styling | Tailwind CSS (CDN) | Fast, utility-first, no custom CSS needed |
| Storage | localStorage | No backend required, works offline |
| Data Format | JSON array in localStorage | Simple to read/write, human-inspectable |
| Deployment | Single `index.html` file | Can be opened directly or hosted on any static host |

### Data Model

Each transaction stored as a JSON object:

```json
{
  "id": "uuid-v4",
  "type": "income | expense",
  "amount": 42.50,
  "category": "Food & Dining",
  "date": "2026-03-09",
  "note": "Lunch with team",
  "createdAt": 1741478400000
}
```

---

## User Interface

### Layout

- Single-page app with two views: **Dashboard** and **All Transactions**
- Navigation: two tabs at the top (Dashboard | Transactions)
- Floating **+ Add Transaction** button always visible
- Add Transaction opens as a modal overlay

### Design Principles

- Clean, minimal — no unnecessary UI elements
- Mobile-friendly (responsive layout)
- Income shown in **green**, expenses in **red**
- Clear, readable typography

---

## Success Metrics

- User can add a transaction in under 10 seconds
- Dashboard loads and displays correct balance instantly
- Data persists correctly across page refreshes
- App works on both desktop and mobile browsers

---

## Out of Scope (Future Considerations)

> These are intentionally excluded from v1 but could be added later if needed.

- Export transactions to CSV
- Filter/search transactions by date range or category
- Simple bar chart for monthly spending
- Dark mode toggle
- Data backup/restore via JSON file
