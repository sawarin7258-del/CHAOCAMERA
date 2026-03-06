import { font, C, S } from "../styles";
import Footer from "../components/Footer";

const steps = [
  { n: 1, t: "เลือกกล้อง",             d: "เลือกกล้องที่ต้องการจากรายการกล้องทั้งหมด"        },
  { n: 2, t: "เลือกวันและจำนวนกล้อง",  d: "กำหนดวันเริ่มต้นและสิ้นสุดการเช่า"              },
  { n: 3, t: "ยืนยันและชำระเงิน",      d: "ชำระเงินผ่านการโอนเงินและแนบหลักฐาน"           },
  { n: 4, t: "รับกล้องและใช้งาน",      d: "รับกล้องที่บ้านและเริ่มถ่ายภาพได้เลย"           },
];

export default function Guide({ onNav }) {
  return (
    <div
      style={{
        minHeight: "calc(100vh - 72px)",
        background: C.bgAlt,
        fontFamily: font,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Main content */}
      <div style={{ textAlign: "center", padding: "80px 60px 80px", flex: 1 }}>
        <h1 style={{ fontSize: 40, fontWeight: 800, color: "#fff", marginBottom: 60 }}>
          วิธีการเช่ากล้อง
        </h1>

        {/* Steps */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: 0,
            position: "relative",
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          {/* Connector line */}
          <div
            style={{
              position: "absolute",
              top: 44,
              left: "12%",
              right: "12%",
              height: 2,
              background: "rgba(255,255,255,0.2)",
              zIndex: 0,
            }}
          />

          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                zIndex: 1,
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  background: `rgba(109,111,255,${0.3 + i * 0.15})`,
                  border: "2px solid rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  fontWeight: 800,
                  marginBottom: 16,
                  boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
                  color: "#fff",
                }}
              >
                {s.n}
              </div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: "#fff" }}>
                {s.t}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.65)",
                  maxWidth: 160,
                  lineHeight: 1.6,
                }}
              >
                {s.d}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => onNav("products")}
          style={{
            ...S.primaryBtn,
            marginTop: 64,
            borderRadius: 30,
            padding: "14px 40px",
            fontSize: 16,
          }}
        >
          เริ่มเช่าตอนนี้
        </button>
      </div>

      <Footer />
    </div>
  );
}