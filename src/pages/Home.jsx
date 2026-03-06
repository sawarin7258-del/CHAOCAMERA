import { ChevronRight } from "lucide-react";
import { font, C, S } from "../styles";
import Footer from "../components/Footer";
import canr6 from "../assets/images/canr6.png";
import digitalImg from "../assets/images/Digiatal.png";
import filmImg from "../assets/images/film.png";

export default function Home({ onNav }) {
  return (
    <div style={{ background: C.bg, minHeight: "calc(100vh - 72px)", fontFamily: font }}>

      {/* ── Hero ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px 80px 60px",
          minHeight: 480,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* BG circle */}
        <div
          style={{
            position: "absolute",
            right: 140,
            top: "50%",
            transform: "translateY(-50%)",
            width: 480,
            height: 480,
            background: "rgba(109,111,255,0.07)",
            borderRadius: "50%",
            zIndex: 0,
          }}
        />

        {/* Text */}
        <div style={{ flex: 1, maxWidth: 520, zIndex: 1 }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(109,111,255,0.2)",
              borderRadius: 20,
              padding: "6px 16px",
              fontSize: 12,
              fontWeight: 600,
              color: C.accent,
              marginBottom: 20,
              letterSpacing: 1,
            }}
          >
            🎥 ระบบเช่ากล้องออนไลน์
          </div>

          <h1
            style={{
              fontSize: 46,
              fontWeight: 800,
              lineHeight: 1.3,
              color: "#fff",
              margin: "0 0 20px",
            }}
          >
            เช่ากล้องคุณภาพ<br />สำหรับทุกช่วงเวลาสำคัญ
          </h1>

          <p style={{ fontSize: 15, color: C.muted, maxWidth: 440, marginBottom: 36, lineHeight: 1.9 }}>
            เลือกเช่ากล้องดิจิทัลและกล้องฟิล์มได้ง่าย ๆ ผ่านระบบออนไลน์<br />
            จองสะดวก ชำระเงินปลอดภัย ติดตามสถานะได้ครบจบในที่เดียว
          </p>

          <div style={{ display: "flex", gap: 16 }}>
            <button
              onClick={() => onNav("products")}
              style={{
                background: "#fff",
                color: "#2d3047",
                border: "none",
                borderRadius: 50,
                padding: "14px 40px",
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: font,
              }}
            >
              เช่าตอนนี้
            </button>
            <button
              onClick={() => onNav("guide")}
              style={{
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.4)",
                borderRadius: 50,
                padding: "14px 32px",
                fontSize: 16,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: font,
              }}
            >
              วิธีการเช่า
            </button>
          </div>
        </div>

        {/* Camera image */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1 }}>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                bottom: -20,
                left: "50%",
                transform: "translateX(-50%)",
                width: 360,
                height: 40,
                background: "rgba(0,0,0,0.2)",
                borderRadius: "50%",
                filter: "blur(20px)",
              }}
            />
            <img
              src={canr6}
              alt="Canon R6"
              style={{
                width: 420,
                objectFit: "contain",
                filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.5))",
                position: "relative",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Category Cards ── */}
      <div style={{ padding: "0 80px 80px", display: "flex", gap: 24 }}>
        {[
          {
            label: "Digital Camera",
            sub: "กล้องดิจิตอล",
            img: digitalImg,
            type: "digital",
          },
          {
            label: "Film Camera",
            sub: "กล้องฟิล์ม",
            img: filmImg,
            type: "film",
          },
        ].map((c) => (
          <div
            key={c.type}
            onClick={() => onNav("products", { filterType: c.type })}
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 16,
              padding: "20px 28px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.14)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
          >
            <div
              style={{
                width: 72,
                height: 72,
                background: "rgba(255,255,255,0.12)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <img src={c.img} alt={c.label} style={{ width: 56, height: 56, objectFit: "contain" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 17, color: "#fff", marginBottom: 4 }}>{c.label}</div>
              <div style={{ fontSize: 13, color: C.muted }}>{c.sub}</div>
            </div>
            <ChevronRight size={18} color={C.muted} style={{ marginLeft: "auto" }} />
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}