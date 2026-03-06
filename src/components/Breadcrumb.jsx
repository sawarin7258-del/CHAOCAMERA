import { font, C } from "../styles";

export default function Breadcrumb({ items = [], onNav }) {
  if (!items || items.length === 0) return null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginBottom: 28,
        fontSize: 13,
        fontFamily: font,
      }}
    >
      {items.map((item, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {i > 0 && <span style={{ color: C.muted }}>›</span>}
          <span
            onClick={() => item.page && onNav && onNav(item.page, item.data || {})}
            style={{
              cursor: item.page ? "pointer" : "default",
              color: item.page ? C.muted : "#fff",
              fontWeight: i === items.length - 1 ? 600 : 400,
            }}
          >
            {item.label}
          </span>
        </span>
      ))}
    </div>
  );
}