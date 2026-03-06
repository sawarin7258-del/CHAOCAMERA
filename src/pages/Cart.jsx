import { useState } from "react";
import { Trash2 } from "lucide-react";
import { font, C, S } from "../styles";
import Footer from "../components/Footer";


export default function Cart({ cartItems, setCartItems, onNav }) {
  const [checked, setChecked] = useState(
    Object.fromEntries(cartItems.map((i) => [i.id, true]))
  );

  const selected   = cartItems.filter((i) => checked[i.id]);
  const totalItems = selected.reduce((s, i) => s + i.qty, 0);
  const totalDays  = selected.reduce((s, i) => Math.max(s, i.days || 0), 0);
  const totalPrice = selected.reduce((s, i) => s + i.price * i.qty * (i.days || 1), 0);

  const updateQty = (id, delta) =>
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i))
    );

  const remove = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
    setChecked((p) => { const n = { ...p }; delete n[id]; return n; });
  };

  return (
    <div style={{ background: C.bg, fontFamily: font, color: "#fff" }}>
      <div style={{ padding: "40px 60px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={() => onNav("products")}
              style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}
            >
              ←
            </button>
            <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>รถเข็น</h2>
          </div>
          <button
            onClick={() => onNav("products")}
            style={{ ...S.primaryBtn, borderRadius: 30, padding: "10px 24px" }}
          >
            + เลือกสินค้าเพิ่ม
          </button>
        </div>

        <div style={{ fontSize: 13, color: C.muted, marginBottom: 28 }}>
          รายการสินค้าที่เลือกเช่า ({cartItems.length} รายการ)
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40 }}>
          {/* Items */}
          <div>
            {cartItems.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 0", color: C.muted }}>
                ไม่มีสินค้าในรถเข็น
              </div>
            )}

            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: 18,
                  borderRadius: 16,
                  marginBottom: 16,
                  background: checked[item.id] ? "rgba(109,111,255,0.18)" : "rgba(255,255,255,0.08)",
                  border: `1px solid ${checked[item.id] ? "rgba(109,111,255,0.5)" : "rgba(255,255,255,0.15)"}`,
                }}
              >
                <input
                  type="checkbox"
                  checked={!!checked[item.id]}
                  onChange={() => setChecked((p) => ({ ...p, [item.id]: !p[item.id] }))}
                />

                <div
                  style={{
                    width: 90, height: 90, borderRadius: 12,
                    background: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <img src={item.img} alt="" style={{ width: "80%", objectFit: "contain" }} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>
                    📅 {item.startDate} - {item.endDate} ({item.days} วัน)
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>
                    ฿ {item.price}{" "}
                    <span style={{ fontSize: 13, fontWeight: 400, color: C.muted }}>/ วัน</span>
                  </div>
                </div>

                <button
                  onClick={() => remove(item.id)}
                  style={{ background: "none", border: "none", cursor: "pointer", color: "#ff6b6b", padding: 8 }}
                >
                  <Trash2 size={18} />
                </button>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    style={{ width: 28, height: 28, borderRadius: 6, border: "none", background: C.accent, color: "#fff", cursor: "pointer" }}
                  >
                    -
                  </button>
                  <span style={{ minWidth: 20, textAlign: "center", fontWeight: 700 }}>{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    style={{ width: 28, height: 28, borderRadius: 6, border: "none", background: C.accent, color: "#fff", cursor: "pointer" }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div>
            <div style={{ ...S.card }}>
              <div style={{ fontWeight: 700, marginBottom: 20, fontSize: 16 }}>สรุปข้อมูลคำสั่งซื้อ</div>

              {[
                ["จำนวนรายการ",      `${selected.length} รายการ`],
                ["จำนวนกล้องทั้งหมด", `${totalItems} ตัว`],
                ["จำนวนวันทั้งหมด",   `${totalDays} วัน`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
                  <span style={{ color: C.muted }}>{k}</span>
                  <span>{v}</span>
                </div>
              ))}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 700,
                  fontSize: 18,
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <span>ราคารวมทั้งหมด</span>
                <span style={{ color: C.accent }}>฿ {totalPrice.toLocaleString()}</span>
              </div>

              <button
                disabled={selected.length === 0}
                onClick={() => onNav("checkout")}
                style={{
                  ...S.primaryBtn,
                  marginTop: 20,
                  width: "100%",
                  padding: 14,
                  borderRadius: 12,
                  opacity: selected.length === 0 ? 0.5 : 1,
                }}
              >
                ไปหน้าชำระเงิน
              </button>

              <button
                onClick={() => onNav("products")}
                style={{
                  ...S.outlineBtn,
                  marginTop: 10,
                  width: "100%",
                  padding: 12,
                  borderRadius: 12,
                  justifyContent: "center",
                }}
              >
                เลือกสินค้าต่อ
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}