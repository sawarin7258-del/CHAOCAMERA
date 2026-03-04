// src/pages/Cart.jsx
import { useState, useEffect } from "react";
import { S, ACCENT } from "../styles.js";

export default function Cart({ cartItems, setCartItems, onNav }) {
  const [checked, setChecked] = useState(() =>
    Object.fromEntries(cartItems.map(i => [i.id, true]))
  );

  useEffect(() => {
    setChecked(prev => {
      const next = {};
      cartItems.forEach(i => { next[i.id] = prev[i.id] !== undefined ? prev[i.id] : true; });
      return next;
    });
  }, [cartItems]);

  const selected = cartItems.filter(i => checked[i.id]);
  const totalItems = selected.reduce((s, i) => s + i.qty, 0);
  const totalDays = selected.reduce((s, i) => Math.max(s, i.days || 0), 0);
  const totalPrice = selected.reduce((s, i) => s + i.price * i.qty * (i.days || 1), 0);

  const updateQty = (id, delta) =>
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));

  const remove = (id) => setCartItems(prev => prev.filter(i => i.id !== id));

  return (
    <div style={S.page}>
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        {/* Left: Cart Items */}
        <div style={{ flex: 1 }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 6 }}>
            <button
              onClick={() => onNav("products")}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", fontSize: 20, padding: 0, display: "flex", alignItems: "center" }}
            >
              ←
            </button>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#fff" }}>รถเข็น</h2>
          </div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 24 }}>
            รายการสินค้าที่เลือกเช่า ( {cartItems.length} รายการ )
          </div>

          {cartItems.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "rgba(255,255,255,0.4)" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🛒</div>
              <div style={{ fontSize: 15 }}>ยังไม่มีสินค้าในรถเข็น</div>
            </div>
          )}

          {cartItems.map(item => (
            <div
              key={item.id}
              style={{
                background: checked[item.id] ? "rgba(109,111,255,0.15)" : "rgba(255,255,255,0.07)",
                border: `1px solid ${checked[item.id] ? "rgba(109,111,255,0.4)" : "rgba(255,255,255,0.15)"}`,
                borderRadius: 16,
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 14,
                transition: "all 0.2s",
              }}
            >
              {/* Checkbox */}
              <div
                onClick={() => setChecked(p => ({ ...p, [item.id]: !p[item.id] }))}
                style={{
                  width: 20, height: 20, borderRadius: 4, cursor: "pointer", flexShrink: 0,
                  border: `2px solid ${checked[item.id] ? ACCENT : "rgba(255,255,255,0.4)"}`,
                  background: checked[item.id] ? ACCENT : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.15s",
                }}
              >
                {checked[item.id] && (
                  <svg width="11" height="11" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
                )}
              </div>

              {/* Image */}
              <div style={{
                width: 90, height: 90, flexShrink: 0,
                background: "rgba(255,255,255,0.9)",
                borderRadius: 12,
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: 8, boxSizing: "border-box",
              }}>
                <img
                  src={item.img} alt={item.name}
                  onError={e => (e.target.style.display = "none")}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: "#fff" }}>{item.name}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {item.startDate} - {item.endDate} ({item.days} วัน)
                </div>
                <div style={{ fontWeight: 800, fontSize: 18, color: "#fff" }}>
                  ฿ {item.price.toLocaleString()} <span style={{ fontSize: 14, fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>/ วัน</span>
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => remove(item.id)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", padding: 4, display: "flex", alignItems: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
                </svg>
              </button>

              {/* Qty */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <button
                  style={{ ...S.qtyBtn, width: 30, height: 30, fontSize: 16 }}
                  onClick={() => updateQty(item.id, -1)}
                >-</button>
                <span style={{ minWidth: 24, textAlign: "center", fontWeight: 700, fontSize: 15 }}>{item.qty}</span>
                <button
                  style={{ ...S.qtyBtn, width: 30, height: 30, fontSize: 16 }}
                  onClick={() => updateQty(item.id, 1)}
                >+</button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Summary */}
        <div style={{ width: 300, flexShrink: 0 }}>
          <div style={S.summaryBox}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>สรุปรายการสั่งเช่า</div>

            <div style={S.summaryRow}>
              <span>จำนวนรายการทั้งหมด</span>
              <span style={{ color: "#fff", fontWeight: 600 }}>{selected.length} รายการ</span>
            </div>
            <div style={S.summaryRow}>
              <span>จำนวนกล้องทั้งหมด</span>
              <span style={{ color: "#fff", fontWeight: 600 }}>{totalItems} กล้อง</span>
            </div>
            <div style={S.summaryRow}>
              <span>จำนวนวันทั้งหมด</span>
              <span style={{ color: "#fff", fontWeight: 600 }}>{totalDays} วัน</span>
            </div>

            <div style={S.summaryTotal}>
              <span>ราคารวมทั้งหมด</span>
              <span style={{ color: ACCENT, fontSize: 22 }}>฿ {totalPrice.toLocaleString()}</span>
            </div>

            <button
              style={{
                ...S.primaryBtn,
                width: "100%",
                borderRadius: 10,
                marginTop: 20,
                padding: 14,
                fontSize: 15,
                opacity: selected.length === 0 ? 0.5 : 1,
              }}
              onClick={() => onNav("checkout")}
              disabled={selected.length === 0}
            >
              ดำเนินการต่อ
            </button>
            <button
              style={{
                ...S.outlineBtn,
                width: "100%",
                borderRadius: 10,
                marginTop: 10,
                padding: 12,
                justifyContent: "center",
                fontSize: 14,
              }}
              onClick={() => onNav("products")}
            >
              เลือกสินค้าต่อ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}