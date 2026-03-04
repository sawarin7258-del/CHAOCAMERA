// src/pages/Checkout.jsx
import { useState } from "react";
import { S, ACCENT } from "../styles.js";

export default function Checkout({ cartItems = [], onNav }) {
  const [form, setForm] = useState({
    firstName: "", lastName: "",
    addr1: "", addr2: "", addr3: "",
    email: "", phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selected = cartItems.filter(Boolean);
  const subtotal = selected.reduce((s, i) => s + i.price * i.qty * (i.days || 1), 0);
  const shipping = 60;
  const total = subtotal + shipping;

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ ...S.page, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 72px)" }}>
        <div style={{ fontSize: 72, marginBottom: 24 }}>🎉</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>ชำระเงินสำเร็จ!</h2>
        <p style={{ color: "rgba(255,255,255,0.6)", marginBottom: 32 }}>ขอบคุณที่ใช้บริการ CHAOCAMERA</p>
        <button style={{ ...S.primaryBtn, padding: "14px 40px", borderRadius: 10, fontSize: 15 }} onClick={() => onNav("home")}>
          กลับหน้าหลัก
        </button>
      </div>
    );
  }

  return (
    <div style={S.page}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 6 }}>
        <button
          onClick={() => onNav("cart")}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", fontSize: 20, padding: 0 }}
        >←</button>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>ชำระเงินและแจ้งโอน</h2>
      </div>
      <p style={{ margin: "0 0 28px 36px", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
        กรุณาตรวจสอบรายละเอียดการชำระเงินและแนบหลักฐานการโอนเงิน
      </p>

      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
        {/* Left */}
        <div style={{ flex: 1 }}>
          {/* Order Items */}
          {selected.map(item => (
            <div key={item.id} style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 16,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 16,
            }}>
              <div style={{
                width: 80, height: 80, flexShrink: 0,
                background: "rgba(255,255,255,0.9)",
                borderRadius: 12,
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: 8, boxSizing: "border-box",
              }}>
                <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 4 }}>{item.name}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 6, display: "flex", alignItems: "center", gap: 4 }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {item.startDate} - {item.endDate} ({item.days} วัน)
                </div>
                <div style={{ fontWeight: 700, fontSize: 18, color: "#fff" }}>
                  ฿ {item.price.toLocaleString()} <span style={{ fontSize: 13, fontWeight: 400, color: "rgba(255,255,255,0.6)" }}>/ วัน</span>
                </div>
              </div>
            </div>
          ))}

          {/* Personal Info Form */}
          <div style={{ marginTop: 8 }}>
            {/* Name row */}
            <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 6 }}>ชื่อ</label>
                <input
                  value={form.firstName}
                  onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                  style={{ ...S.input, borderRadius: 8 }}
                  placeholder=""
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 6 }}>นามสกุล</label>
                <input
                  value={form.lastName}
                  onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                  style={{ ...S.input, borderRadius: 8 }}
                  placeholder=""
                />
              </div>
            </div>

            {/* Address */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", display: "block", marginBottom: 6 }}>ที่อยู่</label>
              <div style={{ display: "flex", gap: 10 }}>
                <input value={form.addr1} onChange={e => setForm(f => ({ ...f, addr1: e.target.value }))}
                  style={{ ...S.input, borderRadius: 8, flex: 1 }} />
                <input value={form.addr2} onChange={e => setForm(f => ({ ...f, addr2: e.target.value }))}
                  style={{ ...S.input, borderRadius: 8, flex: 1 }} />
                <input value={form.addr3} onChange={e => setForm(f => ({ ...f, addr3: e.target.value }))}
                  style={{ ...S.input, borderRadius: 8, flex: 1 }} />
              </div>
            </div>

            {/* Email & Phone */}
            <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
              <div style={{ flex: 1 }}>
                <input
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  style={{ ...S.input, borderRadius: 8 }}
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
              <div style={{ flex: 1 }}>
                <input
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  style={{ ...S.input, borderRadius: 8 }}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <button
              onClick={handleSubmit}
              style={{
                background: "#333", color: "#fff", border: "none",
                borderRadius: 8, padding: "10px 24px",
                cursor: "pointer", fontWeight: 600, fontSize: 14,
              }}
            >
              Submit
            </button>
          </div>

          {/* Payment Slip Upload */}
          <div style={{
            marginTop: 24,
            background: "rgba(255,255,255,0.06)",
            border: "2px dashed rgba(255,255,255,0.2)",
            borderRadius: 12,
            padding: 28,
            textAlign: "center",
            cursor: "pointer",
            color: "rgba(255,255,255,0.4)",
            fontSize: 13,
          }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>📎</div>
            แนบสลิปการโอนเงิน
          </div>
        </div>

        {/* Right: Summary */}
        <div style={{ width: 300, flexShrink: 0 }}>
          <div style={S.summaryBox}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>สรุปข้อมูลคำสั่งซื้อ</div>
            <div style={S.summaryRow}>
              <span>ราคารวม</span>
              <span style={{ color: "#fff", fontWeight: 600 }}>฿{subtotal.toLocaleString()}</span>
            </div>
            <div style={{ ...S.summaryRow, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
              <span>ค่าจัดส่ง</span>
              <span style={{ color: "#fff", fontWeight: 600 }}>฿{shipping}</span>
            </div>
            <div style={S.summaryTotal}>
              <span>ราคารวมทั้งหมด</span>
              <span style={{ color: ACCENT, fontSize: 22 }}>฿ {total.toLocaleString()}</span>
            </div>
          </div>

          {/* QR / Bank transfer placeholder */}
          <div style={{
            ...S.summaryBox,
            marginTop: 16,
            minHeight: 140,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255,255,255,0.3)",
            fontSize: 13,
          }}>
            QR Code / ช่องทางชำระเงิน
          </div>
        </div>
      </div>
    </div>
  );
}