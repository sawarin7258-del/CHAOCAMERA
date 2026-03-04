// src/components/Navbar.jsx
import { ACCENT } from "../styles.js";

export default function Navbar({ onNav, cartCount }) {
  return (
    <nav style={{
      background: "rgba(30,32,60,0.95)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.1)",
      color: "#fff",
      padding: "0 48px",
      height: 72,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div
        onClick={() => onNav("home")}
        style={{ fontWeight: 800, fontSize: 18, letterSpacing: 2, cursor: "pointer", color: "#fff" }}
      >
        CHAOCAMERA
      </div>

      {/* Center Links */}
      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {[
          { label: "หน้าหลัก", page: "home" },
          { label: "วิธีการเช่า", page: "home" },
          { label: "ติดต่อ", page: "home" },
        ].map(({ label, page }) => (
          <span
            key={label}
            onClick={() => onNav(page)}
            style={{ cursor: "pointer", fontSize: 14, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}
          >
            {label}
          </span>
        ))}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <span
            style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}
            onClick={() => onNav("products")}
          >
            กล้อง ▾
          </span>
        </div>
      </div>

      {/* Right Icons */}
      <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
        <NavIcon onClick={() => {}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </NavIcon>
        <NavIcon onClick={() => {}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </NavIcon>
        <NavIcon onClick={() => {}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
          </svg>
        </NavIcon>
        <NavIcon onClick={() => onNav("cart")} badge={cartCount}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </NavIcon>
      </div>
    </nav>
  );
}

function NavIcon({ children, onClick, badge }) {
  return (
    <div
      onClick={onClick}
      style={{ position: "relative", cursor: "pointer", color: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center" }}
    >
      {children}
      {badge > 0 && (
        <div style={{
          position: "absolute", top: -6, right: -6,
          background: ACCENT, borderRadius: "50%",
          width: 16, height: 16, fontSize: 10, fontWeight: 700,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff",
        }}>
          {badge}
        </div>
      )}
    </div>
  );
}