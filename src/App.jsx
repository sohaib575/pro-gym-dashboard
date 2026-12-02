import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, NavLink, Outlet } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Members from "./pages/Members.jsx";
import Reports from "./pages/Reports.jsx";

function getSavedTheme() {
  try {
    return localStorage.getItem("progym-theme") === "dark";
  } catch (e) {
    return false;
  }
}

function Layout() {
  const [dark, setDark] = useState(getSavedTheme);

  // Apply the theme to the page and remember it
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    try {
      localStorage.setItem("progym-theme", dark ? "dark" : "light");
    } catch (e) {}
  }, [dark]);

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><i>PG</i><b>PRO <span>GYM</span></b></div>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/members">Members</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>
        <button className="theme-btn" onClick={() => setDark(!dark)}>
          {dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>
      </aside>
      <main className="content">
        <Outlet context={{ dark }} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
