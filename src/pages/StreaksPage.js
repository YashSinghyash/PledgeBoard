import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StreakMap from "../components/StreakMap";

/**
 * Streaks page
 * Reads gp_history_v1 from localStorage (date-only keys "YYYY-MM-DD" => count)
 * If none exists, it reads gallery dates (gp_gallery_v1) to derive activity.
 */
export default function StreaksPage() {
  const [historyMap, setHistoryMap] = useState({});

  useEffect(() => {
    const raw = localStorage.getItem("gp_history_v1");
    if (raw) {
      try {
        setHistoryMap(JSON.parse(raw));
        return;
      } catch (e) {
        // continue to derive from gallery
      }
    }
    // fallback: derive from gallery (items contain createdAt)
    const galleryRaw = localStorage.getItem("gp_gallery_v1");
    if (galleryRaw) {
      try {
        const gallery = JSON.parse(galleryRaw);
        const map = {};
        gallery.forEach(item => {
          const dateOnly = (item.createdAt || "").slice(0, 10);
          if (dateOnly) map[dateOnly] = (map[dateOnly] || 0) + 1;
        });
        setHistoryMap(map);
      } catch (e) {
        setHistoryMap({});
      }
    } else {
      setHistoryMap({});
    }
  }, []);

  const stats = useMemo(() => {
    // compute current streak and best streak from historyMap
    const dates = Object.keys(historyMap).sort();
    const has = (d) => !!historyMap[d];

    function dateToIso(d) {
      return d.toISOString().slice(0, 10);
    }

    function addDays(d, n) {
      const c = new Date(d);
      c.setDate(c.getDate() + n);
      return c;
    }

    // compute best streak by scanning sorted date list
    const dateSet = new Set(Object.keys(historyMap));
    let best = 0;
    let current = 0;

    // build a list of all recorded dates, then iterate day-by-day across range
    if (dates.length > 0) {
      const start = new Date(dates[0]);
      const end = new Date(dates[dates.length - 1]);
      let ptr = new Date(start);
      let running = 0;
      while (ptr <= end) {
        const iso = dateToIso(ptr);
        if (dateSet.has(iso)) {
          running += 1;
        } else {
          if (running > best) best = running;
          running = 0;
        }
        ptr = addDays(ptr, 1);
      }
      if (running > best) best = running;
    }

    // current streak: start from today go backwards
    let cStreak = 0;
    let cur = new Date();
    while (true) {
      const iso = dateToIso(cur);
      if (dateSet.has(iso)) {
        cStreak += 1;
        cur.setDate(cur.getDate() - 1);
      } else {
        break;
      }
    }

    // total days with activity
    const totalDays = dateSet.size;

    return { currentStreak: cStreak, bestStreak: best, totalDays };
  }, [historyMap]);

  return (
    <div style={{ maxWidth: 1000, margin: "18px auto", padding: 12 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <h2 style={{ margin: 0 }}>Streaks & Activity Map</h2>
          <div style={{ color: "var(--muted)" }}>Visualize your daily completions and streaks.</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Link to="/" className="btn">Back</Link>
        </div>
      </header>

      <section style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 16 }}>
        <aside style={{ background: "#fff", padding: 12, borderRadius: 8, border: "1px solid #eef7ee" }}>
          <h3 style={{ marginTop: 0 }}>Streak Summary</h3>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{stats.currentStreak} day{stats.currentStreak === 1 ? "" : "s"} current streak</div>
          <div style={{ marginTop: 8 }}>Best streak: <strong>{stats.bestStreak}</strong></div>
          <div style={{ marginTop: 8 }}>Total active days: <strong>{stats.totalDays}</strong></div>

          <div style={{ marginTop: 14 }}>
            <button
              className="btn"
              onClick={() => {
                // clear history (user confirmation)
                if (!window.confirm("Clear local activity history? This cannot be undone.")) return;
                localStorage.removeItem("gp_history_v1");
                window.location.reload();
              }}
            >
              Clear local history
            </button>
            <button
              className="btn"
              style={{ marginLeft: 8 }}
              onClick={() => {
                // import gallery items into history
                const galleryRaw = localStorage.getItem("gp_gallery_v1");
                if (!galleryRaw) return alert("No gallery items found to import.");
                const gallery = JSON.parse(galleryRaw);
                const map = {};
                gallery.forEach(item => {
                  const dateOnly = (item.createdAt || "").slice(0, 10);
                  if (dateOnly) map[dateOnly] = (map[dateOnly] || 0) + 1;
                });
                localStorage.setItem("gp_history_v1", JSON.stringify(map));
                alert("Imported gallery dates into history.");
                window.location.reload();
              }}
            >
              Import gallery dates
            </button>
          </div>
        </aside>

        <main style={{ background: "#fff", padding: 12, borderRadius: 8, border: "1px solid #eef7ee" }}>
          <StreakMap historyMap={historyMap} weeks={18} />
        </main>
      </section>
    </div>
  );
}