import { Mail, Phone } from "lucide-react";
import { font } from "../styles";

export default function Footer() {
  return (
    <footer style={{ fontFamily: font }}>
      <div
        style={{
          background: "linear-gradient(90deg, #3a3e6e 0%, #4a5090 50%, #5c6090 100%)",
          padding: "44px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1px 1fr 1px 1fr",
          gap: 0,
          alignItems: "start",
        }}
      >
        {/* Brand */}
        <div style={{ paddingRight: 60 }}>
          <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: 2, marginBottom: 16, color: "#fff" }}>
            CHAOCAMERA
          </div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.9 }}>
            เช่ากล้องคุณภาพ สำหรับทุกช่วงเวลาสำคัญ<br />
            บริการเช่ากล้องดิจิทัลและกล้องฟิล์มออนไลน์
          </div>
        </div>

        {/* Divider */}
        <div style={{ background: "rgba(255,255,255,0.15)", height: "100%", width: 1 }} />

        {/* Support */}
        <div style={{ padding: "0 60px" }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, color: "#fff" }}>Support</div>
          {["คำถามที่พบบ่อย", "เงื่อนไขการใช้งาน"].map((t) => (
            <div
              key={t}
              style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginBottom: 10, cursor: "pointer" }}
            >
              {t}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ background: "rgba(255,255,255,0.15)", height: "100%", width: 1 }} />

        {/* Contact */}
        <div style={{ paddingLeft: 60 }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, color: "#fff" }}>Contact</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
              fontSize: 13,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            <Mail size={14} color="rgba(255,255,255,0.65)" /> chaocamera@gmail.com
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 13,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            <Phone size={14} color="rgba(255,255,255,0.65)" /> 012-127-1277
          </div>
        </div>
      </div>

      <div
        style={{
          background: "rgba(20,22,48,0.7)",
          textAlign: "center",
          padding: "13px",
          fontSize: 12,
          color: "rgba(255,255,255,0.45)",
        }}
      >
        Copy Right 2026 CHAOCAMERA. All rights reserved.
      </div>
    </footer>
  );
}