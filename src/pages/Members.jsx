import { useMemo, useState } from "react";
import data from "../data.json";

const columns = [
  ["name", "Name"],
  ["plan", "Training"],
  ["trainer", "Trainer"],
  ["joined", "Joined"],
  ["visits", "Visits"],
  ["fee", "Fee (Rs)"],
  ["status", "Status"]
];

export default function Members() {
  const [search, setSearch] = useState("");
  const [plan, setPlan] = useState("All");
  const [status, setStatus] = useState("All");
  // sorts is a list, so more than one column can be used: [{ key, dir }]
  const [sorts, setSorts] = useState([{ key: "name", dir: "asc" }]);

  // Click = sort by that column. Shift + click = add it as another sort column.
  function handleSort(key, event) {
    const found = sorts.find((s) => s.key === key);
    if (event.shiftKey) {
      if (found) {
        setSorts(sorts.map((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : s)));
      } else {
        setSorts([...sorts, { key, dir: "asc" }]);
      }
    } else {
      setSorts([{ key, dir: found && sorts.length === 1 && found.dir === "asc" ? "desc" : "asc" }]);
    }
  }

  const rows = useMemo(() => {
    const text = search.trim().toLowerCase();
    const filtered = data.members.filter(
      (m) =>
        (plan === "All" || m.plan === plan) &&
        (status === "All" || m.status === status) &&
        (text === "" || m.name.toLowerCase().includes(text) || m.trainer.toLowerCase().includes(text))
    );
    return [...filtered].sort((a, b) => {
      for (const { key, dir } of sorts) {
        let result = typeof a[key] === "number" ? a[key] - b[key] : String(a[key]).localeCompare(String(b[key]));
        if (result !== 0) return dir === "asc" ? result : -result;
      }
      return 0;
    });
  }, [search, plan, status, sorts]);

  function arrow(key) {
    const index = sorts.findIndex((s) => s.key === key);
    if (index === -1) return "";
    return (sorts[index].dir === "asc" ? " ▲" : " ▼") + (sorts.length > 1 ? index + 1 : "");
  }

  return (
    <>
      <div className="page-head">
        <h1>Members</h1>
        <p>Search, filter and sort your gym members</p>
      </div>
      <div className="card">
        <div className="filters">
          <input
            type="text"
            placeholder="Search by name or trainer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search members"
          />
          <select value={plan} onChange={(e) => setPlan(e.target.value)} aria-label="Filter by training type">
            <option>All</option><option>Strength</option><option>Cardio</option><option>CrossFit</option>
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
            <option>All</option><option>Active</option><option>Expired</option>
          </select>
        </div>
        <p className="hint">Click a column to sort. Hold Shift and click to sort by more than one column.</p>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {columns.map(([key, label]) => (
                  <th key={key} onClick={(e) => handleSort(key, e)}>{label}{arrow(key)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.id}>
                  <td><span className="person"><i>{m.name.charAt(0)}</i>{m.name}</span></td>
                  <td><span className={"plan " + m.plan.toLowerCase()}>{m.plan}</span></td>
                  <td>{m.trainer}</td>
                  <td>{m.joined}</td>
                  <td><span className="visits"><b style={{ width: Math.min(100, (m.visits / 28) * 100) + "%" }} /></span> {m.visits}</td>
                  <td>{m.fee.toLocaleString()}</td>
                  <td><span className={"badge " + m.status.toLowerCase()}>{m.status}</span></td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={7} className="empty">No members found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="hint">Showing {rows.length} of {data.members.length} members</p>
      </div>
    </>
  );
}
