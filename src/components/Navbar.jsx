import { Search, Heart, User, ShoppingCart } from "lucide-react";
import { font, C } from "../styles";

function NavIcon({ children, onClick, badge }) {
  return (
    <div
      onClick={onClick}
      style={{
        position: "relative",
        cursor: "pointer",
        color: "rgba(255,255,255,0.8)",
        display: "flex",
        alignItems: "center",
      }}
    >
      {children}
      {badge > 0 && (
        <div
          style={{
            position: "absolute",
            top: -7,
            right: -7,
            background: C.accent,
            borderRadius: "50%",
            width: 17,
            height: 17,
            fontSize: 10,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
}

export default function Navbar({ onNav, cartCount, page }) {
  return (
    <nav
      style={{
        background: "rgba(22,24,50,0.97)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        color: "#fff",
        padding: "0 60px",
        height: 72,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
        fontFamily: font,
      }}
    >
      <div
        onClick={() => onNav("home")}
        style={{ fontWeight: 800, fontSize: 18, letterSpacing: 2, cursor: "pointer" }}
      >
        CHAOCAMERA
      </div>

      <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
        {[
          { l: "หน้าหลัก",   p: "home"     },
          { l: "วิธีการเช่า", p: "guide"    },
          { l: "ติดต่อ",     p: "guide"    },
          { l: "กล้อง ▾",   p: "products" },
        ].map(({ l, p }) => (
          <span
            key={l}
            onClick={() => onNav(p)}
            style={{
              cursor: "pointer",
              fontSize: 14,
              color: page === p ? "#fff" : "rgba(255,255,255,0.75)",
              fontWeight: page === p ? 700 : 400,
              transition: "color 0.2s",
            }}
          >
            {l}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
        <NavIcon onClick={() => onNav("products")}><Search size={19} /></NavIcon>
        <NavIcon onClick={() => {}}><Heart size={19} /></NavIcon>
        <NavIcon onClick={() => onNav("account")}><User size={19} /></NavIcon>
        <NavIcon onClick={() => onNav("cart")} badge={cartCount}>
          <ShoppingCart size={19} />
        </NavIcon>
      </div>
    </nav>
  );
}