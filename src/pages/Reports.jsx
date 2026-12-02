import { useOutletContext } from "react-router-dom";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from "recharts";
import data from "../data.json";
import { palette, tip } from "../theme.js";

export default function Reports() {
  const { dark } = useOutletContext();
  const p = palette(dark);
  const rows = data.revenue;
  const total = rows.reduce((sum, r) => sum + r.revenue, 0);
  const joined = rows.reduce((sum, r) => sum + r.newMembers, 0);

  return (
    <>
      <div className="page-head">
        <h1>Reports</h1>
        <p>Yearly revenue compared with targets</p>
      </div>
      <div className="stats three">
        <div className="card stat"><div><span>Total Revenue</span><strong>Rs {total}K</strong></div></div>
        <div className="card stat"><div><span>New Members</span><strong>{joined}</strong></div></div>
        <div className="card stat"><div><span>Months on Target</span><strong>{rows.filter((x) => x.revenue >= x.target).length} / 12</strong></div></div>
      </div>
      <div className="card">
        <h2>Revenue vs Target</h2>
        <p className="sub">Rs thousands</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={rows}>
            <CartesianGrid stroke={p.grid} vertical={false} />
            <XAxis dataKey="month" stroke={p.text} />
            <YAxis stroke={p.text} />
            <Tooltip {...tip(dark)} />
            <Legend />
            <Bar dataKey="revenue" name="Revenue" fill={p.c[1]} radius={[6, 6, 0, 0]} />
            <Bar dataKey="target" name="Target" fill={p.c[0]} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2>Monthly Summary</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Month</th><th>Revenue</th><th>Target</th><th>New Members</th><th>Result</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.month}>
                  <td>{r.month}</td>
                  <td>{r.revenue}</td>
                  <td>{r.target}</td>
                  <td>{r.newMembers}</td>
                  <td>{r.revenue >= r.target ? "Target met" : "Below target"}</td>
                </tr>
              ))}
              <tr className="total">
                <td>Total</td><td>{total}</td><td></td><td>{joined}</td><td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
