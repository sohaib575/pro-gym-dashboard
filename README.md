# Pro Gym - Admin Analytics Portal

A multi-view analytics dashboard for a gym, built with React, React Router and Recharts.
It is a frontend-only project. All data comes from a mock JSON file.

Made for **Progree Frontend Development Internship, Task 4**.

## Live Demo

- Live site (Netlify): https://pro-gym-admin.netlify.app
- Source code (GitHub): https://github.com/sohaib575/Pro-Gym-Dashboard

## Features

- **3 views with client-side routing** (React Router): Dashboard, Members and Reports
- **Charts from mock JSON data** (Recharts): revenue area chart, check-ins bar chart, training type donut chart and revenue vs target bar chart. All charts resize with the screen.
- **Members table** with live search (name or trainer) and filters for training type and status
- **Multi-column sorting:** click a column to sort, hold Shift and click to add more sort columns
- **Dark / light mode toggle**, remembered after refresh
- **Responsive layout** for desktop, tablet and phone

## About the Data

- Every member pays a flat monthly fee of Rs 5,000.
- Training types are Strength, Cardio and CrossFit.
- Monthly revenue is calculated from member joining dates (Rs 5,000 per paying member).
- All data is mock data stored in `src/data.json`.

## Technologies

- React 18
- React Router (HashRouter)
- Recharts
- Vite
- CSS3 (Grid, Flexbox, media queries, CSS variables for the dark mode)

## How to Run

You need Node.js installed.

```
npm install
npm run dev
```

Open the link shown in the terminal (usually http://localhost:5173).

## Build for Deployment

```
npm run build
```

This creates a `dist` folder. Upload the `dist` folder to Netlify (drag and drop on app.netlify.com/drop).

## Project Structure

```
Pro-Gym-Dashboard/
  index.html
  package.json
  vite.config.js
  .gitignore
  README.md
  src/
    main.jsx        app entry point
    App.jsx         layout, routes and dark mode
    data.json       mock data (members, revenue, check-ins)
    theme.js        chart colours and tooltip style
    styles.css      styling
    pages/
      Dashboard.jsx
      Members.jsx
      Reports.jsx
```
