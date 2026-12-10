# Student Expense Tracker

A modern, responsive web application built for university students to record, filter, edit, delete, and visualize daily expenses in **Indian Rupees (₹)**. All records persist locally inside the browser using `localStorage`, requiring no external servers, paid APIs, or subscriptions.

## Developer Information

- **Developer:** Mallikarjun Sakri
- **University:** REVA University, Bengaluru
- **Course:** B.Tech Artificial Intelligence and Data Science

---

## Features

- **Full CRUD Operations:**
  - **Create:** Add new expenses with title, amount (₹), date, and category with form validation.
  - **Read:** View all recorded expenses in a clean, responsive desktop table and mobile list view.
  - **Update:** Edit any existing expense record via an accessible modal dialog.
  - **Delete:** Remove expenses safely with an explicit confirmation modal displaying the selected entry.
- **Dashboard Summary Metrics:**
  - **Total Expenses** across all recorded entries in Indian Rupees (`₹`).
  - **Monthly Expenses** for the current month with entry count.
  - **Transaction Count** and average spend per entry.
  - **Highest Spending Category** with percentage share.
- **Advanced Filtering & Sorting:**
  - Search by expense title or category.
  - Filter by category, specific month, or custom start/end date range.
  - Sort by newest, oldest, highest amount, or lowest amount.
  - Export filtered or full expense records to **CSV**.
- **Interactive Category-wise Charts:**
  - Category Share Donut Chart with Indian Rupee tooltips.
  - Category-wise Spending Horizontal Bar Chart (click any bar to filter the ledger).
  - Monthly Spending Trend Bar Chart and Category Summary Table in the Analytics view.
- **100% Client-Side Persistence:**
  - Automatically saves and restores records using browser `localStorage`.
  - Includes sample student starter data on first launch plus controls to reload sample records or clear all data.
- **Responsive Dark Navy & Purple Design:**
  - Built for both desktop dashboards and mobile viewports with clean single-elevation cards, tabular monospace figures, and accessible contrast.

---

## Technologies Used

- **React 19** + **TypeScript** — Component architecture and strict type safety
- **Vite** — Fast development server and production bundler
- **Tailwind CSS v4** — Utility-first styling with dark navy & purple theme tokens
- **Recharts** — Responsive, interactive data visualization charts
- **Lucide React** — Crisp UI iconography
- **Browser `localStorage` API** — Persistent offline-first client storage

---

## Project Structure

```text
student-expense-tracker/
├── index.html                        # Entry HTML & Google Fonts (Plus Jakarta Sans, DM Sans, JetBrains Mono)
├── package.json                      # Project dependencies and build scripts
├── vite.config.ts                    # Vite build & Tailwind plugin configuration
├── README.md                         # Project documentation
└── src/
    ├── main.tsx                      # React root mount
    ├── index.css                     # Global styles, theme typography, tabular numerals
    ├── App.tsx                       # Main dashboard shell, state & CRUD handlers
    ├── types/
    │   └── expense.ts                # Expense interfaces, categories, colors & developer metadata
    ├── utils/
    │   └── formatters.ts             # Indian Rupee (₹) formatting, dates & CSV export
    ├── data/
    │   └── storage.ts                # Browser localStorage read/write & starter sample records
    └── components/
        ├── Sidebar.tsx               # Desktop sidebar & mobile slide-over navigation
        ├── TopBar.tsx                # Contextual header & Add Expense action
        ├── SummaryCards.tsx          # KPI summary cards (Total, Monthly, Count, Top Category)
        ├── CategoryCharts.tsx        # Category share donut & category spending bar charts
        ├── AnalyticsView.tsx         # Timeframe analytics, monthly trend & breakdown table
        ├── ExpenseLedger.tsx         # Search, category/date filters, responsive table & CSV export
        ├── ExpenseFormModal.tsx      # Create & Edit expense modal with validation
        ├── DeleteConfirmModal.tsx    # Delete confirmation dialog
        └── AboutView.tsx             # Project details & browser data management controls
```

---

## Getting Started (Local Execution)

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (bundled with Node.js)

### Installation & Running Locally

1. **Clone the repository:**

   ```bash
   git clone https://github.com/<your-username>/student-expense-tracker.git
   cd student-expense-tracker
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

4. **Type-check and build for production:**

   ```bash
   npm run lint
   npm run build
   ```

5. **Preview the production build locally:**

   ```bash
   npm run preview
   ```

---

## GitHub Deployment Guide

This project is a zero-backend static web application and deploys seamlessly on any static hosting provider:

### Deploy on Vercel or Netlify

1. Push this repository to GitHub.
2. Import the repository in **Vercel** or **Netlify**.
3. Use the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** — no environment variables or API keys are required.

### Deploy on GitHub Pages

1. Set `base: './'` (or `base: '/<repo-name>/'`) in `vite.config.ts`.
2. Run `npm run build` and publish the `dist/` folder using GitHub Actions (`actions/deploy-pages`) or `gh-pages`.

---

## License

Developed by **Mallikarjun Sakri** (REVA University, Bengaluru — B.Tech Artificial Intelligence and Data Science). Released under the Apache-2.0 License.
