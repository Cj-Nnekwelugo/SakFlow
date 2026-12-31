# SakFlow

SakFlow is a friendly, frontend-only personal finance tracker built with React, JavaScript, Vite, and Tailwind CSS. Record income and expenses, set monthly category budgets, and review simple summaries. There is no account, backend, database, bank connection, or financial advice.

Transactions and budgets are stored in the browser's local storage on this device. Use **Clear all local data** in the dashboard to remove them. Browser storage can be cleared separately through the browser's settings.

## Tech stack

- **React 19** - component-based user interface
- **Vite 8** - development server and production bundling
- **JavaScript (ES modules)** - application logic
- **Tailwind CSS 4** - utility-first styling
- **Motion** - interface animations
- **Font Awesome** - interface icons
- **Browser Local Storage** - local transaction and budget persistence
- **ESLint** - code quality and linting

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

## What’s included

- Public landing page with an illustrative dashboard preview and product/privacy overview.
- Dashboard with monthly income, expenses, balance, category spending, recent activity, and budgets.
- Add, edit, delete, and filter income and expense transactions.
- Create, edit, and remove monthly category budgets with spending progress.
- Local storage validation for missing, malformed, or incompatible saved data.
- Responsive layouts and keyboard-accessible form controls.

## Author

Nnekwelugo Chijioke · [Portfolio](https://cjnnekwelugo.vercel.app/)
