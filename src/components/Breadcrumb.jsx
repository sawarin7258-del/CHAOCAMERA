// src/components/Breadcrumb.jsx
import { ACCENT } from "../styles.js";

export default function Breadcrumb({ items = [], onNav }) {
  if (!items || items.length === 0) return null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 28, fontSize: 13 }}>
      {items.map((item, idx) => (
        <span key={idx} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {idx > 0 && <span style={{ color: "rgba(255,255,255,0.4)" }}>›</span>}
          <span
            onClick={() => item.page && onNav && onNav(item.page, item.data || {})}
            style={{
              cursor: item.page ? "pointer" : "default",
              color: item.page ? "rgba(255,255,255,0.7)" : "#fff",
              fontWeight: idx === items.length - 1 ? 600 : 400,
            }}
          >
            {item.label}
          </span>
        </span>
      ))}
    </div>
  );
}