import { Package, Truck, CheckCircle, Send } from "lucide-react";
import { font, C, S } from "../styles";
import Footer from "../components/Footer";

export default function Tracking({ onNav }) {
  const steps = [
    { icon: <Package size={22} />,     label: "รอตรวจสอบ",    date: "05/03/2024", done: true  },
    { icon: <Truck size={22} />,       label: "กำลังจัดส่ง",   date: "06/03/2024", done: true  },
    { icon: <CheckCircle size={22} />, label: "จัดส่งสำเร็จ",  date: "07/03/2024", done: true  },
    { icon: <Send size={22} />,        label: "คืนกล้องสำเร็จ", date: "",           done: false },
  ];

  return (
    <div style={{ background: C.bg, fontFamily: font, color: "#fff" }}>
      <div style={{ padding: "40px 60px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
          <button
            onClick={() => onNav("account")}
            style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}
          >
            ←
          </button>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: 26 }}>ติดตามสถานะการเช่า</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 28 }}>
          {/* LEFT */}
          <div>
            {/* Order info */}
            <div style={{ ...S.card, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                <div>
                  <span style={{ color: C.muted, fontSize: 13 }}>รหัสการสั่งเช่า</span>
                  <div style={{ fontWeight: 700, fontSize: 16, marginTop: 2 }}>#LH127127</div>
                </div>
                <div
                  style={{
                    background: "rgba(109,111,255,0.2)",
                    border: "1px solid rgba(109,111,255,0.4)",
                    borderRadius: 20,
                    padding: "4px 14px",
                    fontSize: 12,
                    color: C.accent,
                  }}
                >
                  อยู่ระหว่างดำเนินการ
                </div>
                <div style={{ marginLeft: "auto" }}>
                  <span style={{ color: C.muted, fontSize: 13 }}>วันที่ต้องคืนกล้อง</span>
                  <div style={{ fontWeight: 600, marginTop: 2 }}>ภายใน 15/03/2024</div>
                </div>
              </div>
            </div>

            {/* Status timeline */}
            <div style={{ ...S.card, marginBottom: 20 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  position: "relative",
                  padding: "16px 0",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "40%",
                    left: "10%",
                    right: "10%",
                    height: 2,
                    background: "rgba(255,255,255,0.15)",
                    zIndex: 0,
                  }}
                />
                {steps.map((step, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      zIndex: 1,
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        background: step.done ? C.accent : "rgba(255,255,255,0.1)",
                        border: `2px solid ${step.done ? C.accent : "rgba(255,255,255,0.2)"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: step.done ? "#fff" : C.muted,
                      }}
                    >
                      {step.icon}
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: step.done ? "#fff" : C.muted }}>
                        {step.label}
                      </div>
                      <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{step.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping */}
            <div style={{ ...S.card, marginBottom: 16, display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Truck size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>
                  วิธีการจัดส่ง: <span style={{ color: C.accent }}>J&T Express</span>
                </div>
                <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>เลขพัสดุ: 12345678</div>
              </div>
              <button style={{ ...S.outlineBtn, fontSize: 13, padding: "8px 16px" }}>ตรวจสอบพัสดุ</button>
            </div>

            {/* Return deadline */}
            <div style={{ ...S.card, display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                📅
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>วันกำหนดคืนกล้อง</div>
                <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>ภายใน 15/03/2024</div>
              </div>
              <button style={{ ...S.primaryBtn, fontSize: 13, padding: "8px 16px" }}>ยืนยันการคืนกล้อง</button>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            {/* Return address */}
            <div style={{ ...S.card, marginBottom: 20 }}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>ที่อยู่ในการจัดส่งคืน</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", lineHeight: 1.8 }}>
                นายมาร์ค ลี<br />
                208/7 อาคารกรุ ทาวเวอร์ 18<br />
                ถนนรัชดาภิเษก แขวงห้วยขวาง<br />
                เขตห้วยขวาง กรุงเทพมหานคร 10310<br />
                <span style={{ color: C.muted }}>โทร 061-127-1277</span>
              </div>
              <button
                onClick={() => onNav("cart")}
                style={{
                  ...S.outlineBtn,
                  marginTop: 16,
                  width: "100%",
                  justifyContent: "center",
                  padding: 12,
                  borderRadius: 10,
                }}
              >
                ยกเลิก
              </button>
            </div>

            {/* Upload proof */}
            <div style={{ ...S.card }}>
              <div style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>แนบหลักฐานการจัดส่ง</div>
              <div
                style={{
                  border: "2px dashed rgba(255,255,255,0.2)",
                  borderRadius: 12,
                  padding: 28,
                  textAlign: "center",
                  marginBottom: 14,
                  cursor: "pointer",
                  color: C.muted,
                }}
              >
                <div style={{ fontSize: 28 }}>📷</div>
                <div style={{ marginTop: 8 }}>อัปโหลดหลักฐานการจัดส่ง</div>
                <div style={{ fontSize: 12, marginTop: 6 }}>รองรับไฟล์ JPG, PNG, PDF (สูงสุด 5 MB)</div>
              </div>
              <button style={{ ...S.primaryBtn, width: "100%", padding: 14, borderRadius: 10 }}>
                ยืนยันการจัดส่ง
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}