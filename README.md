# Pro Gym - Admin Analytics Portal

Multi-view analytics dashboard for a gym, built with React, React Router and Recharts.
Made for **Progree Frontend Development Internship, Task 4**.

## Live Demo
- Live site: [Paste your Netlify link here]
- Source code: [Paste your GitHub link here]

## Features
- 3 views with client-side routing (React Router): Dashboard, Members, Reports
- Charts from mock JSON data (Recharts): line, bar and pie charts that resize with the screen
- Members table with live search, plan and status filters
- Multi-column sorting: click a column to sort, Shift + click to add more sort columns
- Dark / light mode toggle (remembered after refresh)
- Responsive layout for desktop, tablet and phone

## Run the project
```
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).

## Build for deployment
```
npm run build
```
This creates a `dist` folder. Upload the `dist` folder to Netlify (drag and drop).

## Structure
```
src/
  App.jsx          layout, routes and dark mode
  data.json        mock data (members, revenue, check-ins)
  theme.js         chart colours
  styles.css       styling
  pages/           Dashboard.jsx, Members.jsx, Reports.jsx
```
