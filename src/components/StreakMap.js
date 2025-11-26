import React, { useMemo } from "react";

/**
 * StreakMap
 * Props:
 *  - historyMap: object mapping "YYYY-MM-DD" => count
 *  - weeks: number of weeks to show (defaults to 18)
 *
 * Renders a GitHub-like contribution calendar (columns = weeks, rows = Sun..Sat).
 */
export default function StreakMap({ historyMap = {}, weeks = 18 }) {
  // generate dates for the grid: weeks * 7 days ending today
  const today = new Date();
  const totalDays = weeks * 7;
  const startDate = new Date();
  startDate.setDate(today.getDate() - (totalDays - 1));

  const cells = useMemo(() => {
    const arr = [];
    for (let i = 0; i < totalDays; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const count = historyMap[iso] || 0;
      arr.push({ date: d, iso, count });
    }
    // Group into weeks (columns) where each column contains 7 days (Sun -> Sat)
    const cols = [];
    for (let i = 0; i < weeks; i++) {
      const colDays = arr.slice(i * 7, i * 7 + 7);
      cols.push(colDays);
    }
    return cols;
  }, [historyMap, weeks, startDate, totalDays]);

  // color scale: 0..4
  const getLevel = (count) => {
    if (!count) return 0;
    if (count >= 4) return 4;
    if (count >= 2) return 3;
    return 2;
  };

  // weekday labels on the left (Mon/Wed/Fri or Sun)
  const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
        <div style={{ fontWeight: 600 }}>Activity calendar</div>
        <div style={{ color: "var(--muted)", fontSize: 13 }}>Last {weeks} weeks</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Less</span>
          <div style={{ display: "flex", gap: 4 }}>
            <div className="heat-legend heat-0" />
            <div className="heat-legend heat-2" />
            <div className="heat-legend heat-3" />
            <div className="heat-legend heat-4" />
          </div>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>More</span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {/* weekday labels */}
        <div style={{ display: "grid", gridTemplateRows: "repeat(7, 16px)", gap: 6, marginRight: 6 }}>
          {weekdayLabels.map((w, i) => (
            <div key={w} style={{ fontSize: 11, color: "var(--muted)", height: 16, lineHeight: "16px" }}>
              {i % 2 === 0 ? w : ""}
            </div>
          ))}
        </div>

        {/* columns (weeks) */}
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 6 }}>
          {cells.map((col, ci) => (
            <div key={ci} style={{ display: "grid", gridTemplateRows: "repeat(7, 16px)", gap: 6 }}>
              {col.map((cell) => {
                const level = getLevel(cell.count);
                const isFuture = (new Date(cell.date) > new Date());
                return (
                  <div
                    key={cell.iso}
                    title={`${cell.iso} • ${cell.count} activity`}
                    className={`heat-cell heat-${level}`}
                    style={{ opacity: isFuture ? 0.3 : 1 }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}