import { useOutletContext } from "react-router-dom";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";
import data from "../data.json";
import { palette, tip } from "../theme.js";

const icons = {
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  check: "M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4 12 14.01l-3-3",
  wallet: "M20 12V8H6a2 2 0 0 1 0-4h12v4 M4 6v12a2 2 0 0 0 2 2h14v-4 M18 12a2 2 0 0 0 0 4h4v-4Z",
  pulse: "M22 12h-4l-3 9L9 3l-3 9H2"
};

function Icon({ name }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

export default function Dashboard() {
  const { dark } = useOutletContext();
  const p = palette(dark);
  const { members, revenue, checkins } = data;

  const active = members.filter((m) => m.status === "Active");
  const stats = [
    ["Total Members", members.length, "users", 0],
    ["Active Members", active.length, "check", 2],
    ["Monthly Fee", "Rs 5,000", "wallet", 1],
    ["Avg Visits / Month", Math.round(members.reduce((s, m) => s + m.visits, 0) / members.length), "pulse", 3]
  ];
  const plans = ["Strength", "Cardio", "CrossFit"].map((name) => ({
    name,
    value: members.filter((m) => m.plan === name).length
  }));

  return (
    <>
      <div className="page-head">
        <h1>Dashboard</h1>
        <p>Overview of Pro Gym performance</p>
      </div>

      <div className="stats">
        {stats.map(([label, value, icon, color]) => (
          <div className="card stat" key={label}>
            <div className="chip" style={{ color: p.c[color], background: p.c[color] + "22" }}>
              <Icon name={icon} />
            </div>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>Revenue</h2>
          <p className="sub">Rs thousands (Rs 5,000 per member)</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenue} margin={{ left: -15, right: 8 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={p.c[0]} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={p.c[0]} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={p.grid} vertical={false} />
              <XAxis dataKey="month" stroke={p.text} tickLine={false} axisLine={false} />
              <YAxis stroke={p.text} tickLine={false} axisLine={false} />
              <Tooltip {...tip(dark)} />
              <Area type="monotone" dataKey="revenue" stroke={p.c[0]} strokeWidth={3} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2>Check-ins by Day</h2>
          <p className="sub">Average members visiting per day</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={checkins} margin={{ left: -15, right: 8 }}>
              <CartesianGrid stroke={p.grid} vertical={false} />
              <XAxis dataKey="day" stroke={p.text} tickLine={false} axisLine={false} />
              <YAxis stroke={p.text} tickLine={false} axisLine={false} />
              <Tooltip {...tip(dark)} />
              <Bar dataKey="count" name="Check-ins" fill={p.c[1]} radius={[8, 8, 0, 0]} maxBarSize={38} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h2>Members by Training Type</h2>
        <p className="sub">Share of members in each training type</p>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={plans} dataKey="value" nameKey="name" innerRadius={65} outerRadius={100} paddingAngle={3} label>
              {plans.map((item, i) => (
                <Cell key={item.name} fill={p.c[i]} stroke="none" />
              ))}
            </Pie>
            <Tooltip {...tip(dark)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
