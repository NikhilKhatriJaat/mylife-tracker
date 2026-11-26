# MyLife Tracker

A personal life management dashboard built with HTML, CSS and JavaScript.

## About

MyLife Tracker is a personal life management application that helps a user organise their day in one place. Instead of using separate apps for a to-do list, daily habits and daily spending, it brings all three together in a single dashboard.

The user can plan tasks, build good habits by marking them done every day, and keep a record of expenses by category. The Dashboard then shows a quick summary of everything — how many tasks are pending, how many habits are completed today, and how much money has been spent — so the user can take control of their day at a glance.

This project is built as a Full Stack project using only front-end technologies (HTML, CSS and JavaScript), with the browser's `localStorage` used for data storage.

## Features

- **Dashboard** — overview with total tasks, completed tasks, habits done today, and total expenses
- **Task Tracker** — add, complete (checkbox) and delete tasks
- **Habit Tracker** — add habits and mark them done for today
- **Expense Tracker** — add expenses with amount and category (Food, Travel, Shopping, Bills, Other)

All data is saved in the browser using `localStorage`, so tasks, habits and expenses stay after refreshing the page.

## Files

- `index.html` — page structure
- `style.css` — styling and responsive layout
- `script.js` — tab switching, trackers, dashboard stats and localStorage logic

## How It Works

The page has 4 tabs at the top. Clicking a tab hides the other sections and shows only the selected one.

1. **Dashboard** — This is the home view. It shows 4 cards: Total Tasks, Completed, Habits Today and Expenses, plus a Quick Overview line. These numbers update automatically every time a task, habit or expense is added, completed or deleted.
2. **Tasks** — Type a task and click **Add Task**. The task appears in the list below. Tick its checkbox to mark it completed (it gets a line through it and the Completed count on the Dashboard goes up), or click **Delete** to remove it.
3. **Habits** — Type a habit (for example, "Morning exercise") and click **Add Habit**. Tick its checkbox on the days you do it. The Dashboard counts only the habits ticked for today's date.
4. **Expenses** — Enter an expense name, an amount in ₹, and a category (Food, Travel, Shopping, Bills or Other), then click **Add Expense**. The expense is added to the list and the Dashboard total is updated.

**Data storage:** Every change is saved immediately in the browser's `localStorage` under the keys `mlt_tasks`, `mlt_habits` and `mlt_expenses`. That is why the data is still there after refreshing or reopening the page, without any server or database.

## How to Run

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server
```

Then open `http://localhost:8000` in your browser.

## Author

Nikhil Khatri — BTech CSE (Full Stack), 3rd Semester, Bennett University

Full Stack Project
