import { User, Phone, Mail } from "lucide-react";
import { font, C, S } from "../styles";
import { cameras } from "../data/cameras";
import Footer from "../components/Footer";

const rentals = [
  {
    id: "#LH127127",
    name: "Canon EOS 5D Mark IV",
    dates: "08/03/2024 - 10/03/2024",
    price: 5700,
    status: "อยู่ระหว่างดำเนินการ",
    statusColor: "#6d6fff",
    img: cameras[0].img,
  },
  {
    id: "#LH127128",
    name: "Canon EOS 5D Mark IV",
    dates: "08/03/2024 - 10/03/2024",
    price: 1500,
    status: "คืนสำเร็จ",
    statusColor: "#5c6297",
    img: cameras[0].img,
  },
  {
    id: "#LH127129",
    name: "Canon EOS 5D Mark IV",
    dates: "08/03/2024 - 10/03/2024",
    price: 7000,
    status: "คืนเลยกำหนด",
    statusColor: "#d49c5d",
    img: cameras[0].img,
  },
];

export default function Account({ onNav }) {
  return (
    <div style={{ background: C.bg, fontFamily: font, color: "#fff" }}>
      <div style={{ padding: "40px 60px" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
          <button
            onClick={() => onNav("home")}
            style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}
          >
            ←
          </button>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: 26 }}>บัญชี</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 36 }}>
          {/* Profile card */}
          <div style={{ ...S.card, textAlign: "center", padding: 30 }}>
            <img
              src="https://i.pinimg.com/736x/68/6e/40/686e404c0dc7c3d6f34b1f7a7b7d41dd.jpg"
              alt="avatar"
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: 16,
                border: "3px solid rgba(255,255,255,0.2)",
              }}
            />
            <h3 style={{ margin: "0 0 16px", fontWeight: 700, fontSize: 18 }}>แฮชาน ลี</h3>

            {[
              { icon: <User size={15} />,  text: "haechan_socute"      },
              { icon: <Phone size={15} />, text: "061-127-1127"        },
              { icon: <Mail size={15} />,  text: "leehaechan@mail.com" },
            ].map(({ icon, text }) => (
              <div
                key={text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  marginBottom: 10,
                  fontSize: 13,
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                {icon} {text}
              </div>
            ))}

            <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "center" }}>
              <button
                style={{
                  background: C.accent,
                  border: "none",
                  padding: "8px 18px",
                  borderRadius: 20,
                  color: "#fff",
                  cursor: "pointer",
                  fontFamily: font,
                  fontWeight: 600,
                }}
              >
                แก้ไขข้อมูล
              </button>
              <button
                onClick={() => onNav("login")}
                style={{
                  background: "#ff6b6b",
                  border: "none",
                  padding: "8px 18px",
                  borderRadius: 20,
                  color: "#fff",
                  cursor: "pointer",
                  fontFamily: font,
                  fontWeight: 600,
                }}
              >
                ออกจากระบบ
              </button>
            </div>
          </div>

          {/* Rental history */}
          <div>
            <h3 style={{ margin: "0 0 20px", fontWeight: 700, fontSize: 18 }}>ประวัติการเช่า</h3>

            {rentals.map((r) => (
              <div
                key={r.id}
                onClick={() => onNav("tracking")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "18px 20px",
                  borderRadius: 14,
                  marginBottom: 16,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.12)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    background: "#fff",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <img src={r.img} alt="" style={{ width: "85%", objectFit: "contain" }} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 2 }}>
                    รหัสการสั่งเช่า {r.id}
                  </div>
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>{r.name}</div>
                  <div style={{ fontSize: 12, color: C.muted }}>📅 {r.dates}</div>
                </div>

                <div
                  style={{
                    background: r.statusColor + "33",
                    border: `1px solid ${r.statusColor}66`,
                    color: r.statusColor,
                    padding: "5px 14px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {r.status}
                </div>

                <div style={{ fontSize: 20, fontWeight: 800, flexShrink: 0 }}>
                  ฿ {r.price.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}