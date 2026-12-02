// Chart colours (the page itself stays grey and black)
export function palette(dark) {
  return dark
    ? { c: ["#fb923c", "#38bdf8", "#34d399", "#a78bfa"], grid: "#2a2a2e", text: "#9ca3af" }
    : { c: ["#f97316", "#0ea5e9", "#10b981", "#8b5cf6"], grid: "#e5e7eb", text: "#6b7280" };
}

// Tooltip box that matches the current theme
export function tip(dark) {
  return {
    contentStyle: {
      background: dark ? "#1c1c1f" : "#ffffff",
      border: "1px solid " + (dark ? "#2f2f34" : "#e5e7eb"),
      borderRadius: 10,
      color: dark ? "#f3f4f6" : "#111111",
      boxShadow: "0 8px 24px rgba(0,0,0,0.18)"
    },
    labelStyle: { color: dark ? "#f3f4f6" : "#111111", fontWeight: 600 },
    itemStyle: { color: dark ? "#d1d5db" : "#374151" },
    cursor: { fill: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)" }
  };
}
