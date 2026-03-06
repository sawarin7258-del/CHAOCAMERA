import { useState } from "react";
import { Check, CheckCircle } from "lucide-react";
import { font, C, S, BANKS } from "../styles";
import Footer from "../components/Footer";

export default function Checkout({ cartItems = [], onNav }) {
  const [form, setForm] = useState({
    firstName: "", lastName: "",
    addr1: "", addr2: "", addr3: "",
    email: "", phone: "",
  });
  const [slipUploaded,  setSlipUploaded]  = useState(false);
  const [savedAddr,     setSavedAddr]     = useState(false);
  const [selectedBank,  setSelectedBank]  = useState("kasikorn");

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty * (i.days || 1), 0);
  const shipping  = 60;
  const total     = subtotal + shipping;
  const bank      = BANKS.find((b) => b.id === selectedBank);

  return (
    <div style={{ background: C.bg, fontFamily: font, color: "#fff" }}>
      <div style={{ padding: "40px 60px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
          <button
            onClick={() => onNav("cart")}
            style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}
          >
            ←
          </button>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: 26 }}>ชำระเงินและแจ้งโอน</h2>
        </div>
        <p style={{ margin: "0 0 28px 36px", fontSize: 13, color: C.muted }}>
          กรุณาตรวจสอบรายละเอียดการชำระเงินและแนบหลักฐานการโอนเงิน
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 28 }}>
          {/* LEFT */}
          <div>
            {/* Order summary */}
            <div style={{ ...S.card, marginBottom: 18 }}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>สรุปข้อมูลคำสั่งซื้อ</div>
              {cartItems.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}>
                  <span style={{ color: C.muted }}>
                    {item.name} x{item.qty} ({item.days} วัน)
                  </span>
                  <span>฿{(item.price * item.qty * (item.days || 1)).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 14 }}>
                <span style={{ color: C.muted }}>ค่าจัดส่ง</span>
                <span>฿{shipping}</span>
              </div>
              <div
                style={{
                  display: "flex", justifyContent: "space-between",
                  marginTop: 12, fontWeight: 700, fontSize: 16,
                  paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <span>ราคารวมทั้งหมด</span>
                <span style={{ color: C.accent }}>฿ {total.toLocaleString()}</span>
              </div>
            </div>

            {/* Address form */}
            <div style={{ ...S.card }}>
              <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>ที่อยู่ในการจัดส่ง</div>

              <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <input
                  placeholder="ชื่อ"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  style={{ ...S.input, flex: 1 }}
                />
                <input
                  placeholder="นามสกุล"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  style={{ ...S.input, flex: 1 }}
                />
              </div>

              <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <input
                  placeholder="ที่อยู่"
                  value={form.addr1}
                  onChange={(e) => setForm({ ...form, addr1: e.target.value })}
                  style={{ ...S.input, flex: 2 }}
                />
                <input
                  placeholder="แขวง/ตำบล"
                  value={form.addr2}
                  onChange={(e) => setForm({ ...form, addr2: e.target.value })}
                  style={{ ...S.input, flex: 1 }}
                />
              </div>

              <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                <input
                  placeholder="จังหวัด"
                  value={form.addr3}
                  onChange={(e) => setForm({ ...form, addr3: e.target.value })}
                  style={{ ...S.input, flex: 1 }}
                />
              </div>

              <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <input
                  placeholder="อีเมล"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={{ ...S.input, flex: 1 }}
                />
                <input
                  placeholder="โทรศัพท์"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  style={{ ...S.input, flex: 1 }}
                />
              </div>

              {/* Save button */}
              <button
                onClick={() => setSavedAddr(true)}
                style={{
                  ...S.outlineBtn,
                  width: "100%",
                  justifyContent: "center",
                  padding: "11px 20px",
                  borderRadius: 10,
                  background:   savedAddr ? "rgba(109,255,163,0.12)" : "transparent",
                  border:       savedAddr ? "1px solid rgba(109,255,163,0.5)" : `1px solid ${C.cardBorder}`,
                  color:        savedAddr ? "#6dffa3" : "#fff",
                  gap: 8,
                }}
              >
                {savedAddr ? <><Check size={15} /> บันทึกข้อมูลแล้ว</> : "💾 บันทึกข้อมูล"}
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            {/* Payment method */}
            <div style={{ ...S.card, marginBottom: 18 }}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>วิธีการชำระเงิน</div>

              {/* Bank selector grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
                {BANKS.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => setSelectedBank(b.id)}
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "10px 14px",
                      borderRadius: 10,
                      cursor: "pointer",
                      border: selectedBank === b.id
                        ? `1.5px solid ${b.color}`
                        : "1.5px solid rgba(255,255,255,0.12)",
                      background: selectedBank === b.id
                        ? `${b.color}22`
                        : "rgba(255,255,255,0.05)",
                      transition: "all 0.15s",
                    }}
                  >
                    <div
                      style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: b.color,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 16, flexShrink: 0,
                      }}
                    >
                      {b.icon}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{b.short}</div>
                    {selectedBank === b.id && (
                      <Check size={14} color="#6dffa3" style={{ marginLeft: "auto" }} />
                    )}
                  </div>
                ))}
              </div>

              {/* Selected bank detail */}
              <div
                style={{
                  background: "rgba(255,255,255,0.06)",
                  padding: "14px 16px",
                  borderRadius: 10,
                  border: `1px solid ${bank.color}44`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44, height: 44, borderRadius: 10,
                      background: bank.color,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 20, flexShrink: 0,
                    }}
                  >
                    {bank.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{bank.name}</div>
                    <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{bank.accountName}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4, letterSpacing: 1 }}>
                      {bank.accountNo}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upload slip */}
            <div style={{ ...S.card }}>
              <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>แนบหลักฐานการโอนเงิน</div>

              <div
                onClick={() => setSlipUploaded(true)}
                style={{
                  border: `2px dashed ${slipUploaded ? C.accent : "rgba(255,255,255,0.2)"}`,
                  borderRadius: 12,
                  padding: 32,
                  textAlign: "center",
                  marginBottom: 16,
                  cursor: "pointer",
                  color: slipUploaded ? C.accent : C.muted,
                  background: slipUploaded ? "rgba(109,111,255,0.1)" : "transparent",
                  transition: "all 0.2s",
                }}
              >
                {slipUploaded ? (
                  <><CheckCircle size={32} /><div style={{ marginTop: 8 }}>อัปโหลดสำเร็จ</div></>
                ) : (
                  <>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>📷</div>
                    <div>อัปโหลดหลักฐานการชำระเงิน</div>
                    <div style={{ fontSize: 12, marginTop: 6 }}>รองรับไฟล์ JPG, PNG, PDF</div>
                  </>
                )}
              </div>

              <button
                onClick={() => onNav("tracking")}
                style={{ ...S.primaryBtn, width: "100%", padding: 14, borderRadius: 10 }}
              >
                ยืนยันการชำระเงิน
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}