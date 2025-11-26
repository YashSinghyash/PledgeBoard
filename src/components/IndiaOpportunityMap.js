import React, { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { scaleLinear } from "d3-scale";
import geoData from "../data/india_states.geojson"; // local geojson file (downloaded to src/data)

/**
 * IndiaOpportunityMap (local-geojson version)
 * - Expects a local file at src/data/india_states.geojson (imported above)
 * - Avoids remote fetch/CORS issues by bundling the geojson
 *
 * If you still see "Map data not found", confirm that src/data/india_states.geojson exists.
 */

const SAMPLE_SCORES = {
  "Maharashtra": 95,
  "Karnataka": 85,
  "Tamil Nadu": 78,
  "Gujarat": 73,
  "Uttar Pradesh": 60,
  "West Bengal": 65,
  "Rajasthan": 55,
  "Andhra Pradesh": 70,
  "Telangana": 80,
  "Kerala": 68,
  "Punjab": 50,
  "Haryana": 58,
  "Bihar": 45,
  "Odisha": 52,
  "Madhya Pradesh": 48,
  "Chhattisgarh": 40,
  "Assam": 38,
  "Jharkhand": 35,
  "Himachal Pradesh": 30,
  "Jammu & Kashmir": 28,
  "Uttarakhand": 33,
  "Goa": 25,
  "Tripura": 22,
  "Meghalaya": 20,
  "Manipur": 18,
  "Nagaland": 15,
  "Sikkim": 12,
  "Arunachal Pradesh": 10,
  "Mizoram": 8
};

export default function IndiaOpportunityMap() {
  const [hover, setHover] = useState(null);

  // confirm geoData loaded
  const hasGeo = !!(geoData && geoData.features && geoData.features.length > 0);

  const scores = useMemo(() => SAMPLE_SCORES, []);
  const maxScore = useMemo(() => Math.max(...Object.values(scores)), [scores]);

  const colorScale = useMemo(
    () =>
      scaleLinear()
        .domain([0, Math.max(1, maxScore)])
        .range(["#eef7ee", "#2e7d32"]),
    [maxScore]
  );

  function getName(props) {
    return props.st_nm || props.ST_NM || props.NAME_1 || props.name || props.state || props.NAME || "Unknown";
  }

  if (!hasGeo) {
    return (
      <div style={{ padding: 24, textAlign: "center", color: "var(--muted)" }}>
        <div style={{ marginBottom: 8, fontWeight: 600 }}>Map data not found</div>
        <div style={{ marginBottom: 12 }}>
          The local GeoJSON file is missing or invalid.
        </div>
        <div style={{ fontSize: 13 }}>
          Please ensure <code>src/data/india_states.geojson</code> exists and restart the dev server.
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "relative" }}>
      <div style={{ marginBottom: 8, display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ fontWeight: 600 }}>Opportunity heat</div>
        <div style={{ color: "var(--muted)", fontSize: 13 }}>Darker = higher opportunity (sample)</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>Low</span>
          <div style={{ width: 120, display: "flex", gap: 4 }}>
            <div style={{ flex: 1, height: 10, background: "#eef7ee", borderRadius: 2 }} />
            <div style={{ flex: 1, height: 10, background: "#9fe19a", borderRadius: 2 }} />
            <div style={{ flex: 1, height: 10, background: "#62d062", borderRadius: 2 }} />
            <div style={{ flex: 1, height: 10, background: "#2e7d32", borderRadius: 2 }} />
          </div>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>High</span>
        </div>
      </div>

      <div style={{ border: "1px solid #eef7ee", borderRadius: 8, padding: 8 }}>
        <ComposableMap projection="geoMercator" projectionConfig={{ scale: 1000, center: [80, 22] }} width={800} height={560}>
          <Geographies geography={geoData}>
            {({ geographies }) =>
              geographies.map((geoItem) => {
                const props = geoItem.properties || {};
                const name = getName(props);
                const score = scores[name] || 0;
                const color = colorScale(score);
                return (
                  <Geography
                    key={geoItem.rsmKey}
                    geography={geoItem}
                    onMouseEnter={() => setHover({ name, score })}
                    onMouseLeave={() => setHover(null)}
                    style={{
                      default: { fill: color, stroke: "#e6f0e6", outline: "none" },
                      hover: { fill: "#4caf50", stroke: "#2e7d32", outline: "none", cursor: "pointer" },
                      pressed: { fill: color, outline: "none" }
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </div>

      {hover && (
        <div className="map-tooltip" style={{ position: "absolute", right: 12, top: 12, padding: 8, background: "#fff", border: "1px solid #eee", borderRadius: 6, boxShadow: "0 6px 18px rgba(0,0,0,0.06)" }}>
          <div style={{ fontWeight: 700 }}>{hover.name}</div>
          <div style={{ color: "var(--muted)", fontSize: 13 }}>Opportunity score: {hover.score}</div>
        </div>
      )}
    </div>
  );
}