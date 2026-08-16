# Habit Tracker — Week 3 Assignment

A React-based Habit Tracker application built for the **Frontend AI Engineering Week 3** assignment. Track daily habits, monitor streaks, view progress, and visualize completions on a calendar.

## Features

- Add, edit, and delete habits
- Mark habits as completed for today
- Daily streak counter per habit
- Weekly progress tracking with progress bars
- Calendar view with month navigation and habit filtering
- Responsive layout for mobile, tablet, and desktop
- Optional dark mode with persisted preference

## Tech Stack

- **React 19** (Vite)
- **Tailwind CSS 4**
- **LocalStorage** for data persistence

## Project Structure

```
src/
├── components/
│   ├── Calendar.jsx
│   ├── HabitCard.jsx
│   ├── HabitForm.jsx
│   ├── ProgressBar.jsx
│   └── StatsOverview.jsx
├── hooks/
│   ├── useDarkMode.js
│   └── useHabits.js
├── utils/
│   └── dateUtils.js
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Usage

1. **Add a habit** using the form at the top.
2. **Mark complete** by clicking the circle checkbox on a habit card.
3. **Edit or delete** habits using the action buttons on each card.
4. **View streaks and weekly progress** on each habit card.
5. **Use the calendar** to see completed days; filter by habit or view all habits.
6. **Toggle dark mode** from the header.

## Assignment Documentation

| File | Description |
|------|-------------|
| [PROMPTS.md](./PROMPTS.md) | All prompts used during development |
| [AI_ASSISTANCE.md](./AI_ASSISTANCE.md) | How AI assisted during implementation |
| [MANUAL_IMPROVEMENTS.md](./MANUAL_IMPROVEMENTS.md) | Manual improvements after reviewing AI code |

## Submission Checklist

- [x] Completed application
- [ ] GitHub repository link
- [x] Prompts used (`PROMPTS.md`)
- [x] Explanation of AI assistance (`AI_ASSISTANCE.md`)
- [x] Examples of manual improvements (`MANUAL_IMPROVEMENTS.md`)

## License

This project was created for educational purposes as part of the Frontend AI Engineering course.
