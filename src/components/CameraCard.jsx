// src/components/CameraCard.jsx
import { S, ACCENT } from "../styles.js";

export default function CameraCard({ camera, onNav }) {
  return (
    <div
      style={{
        ...S.card,
        padding: 0,
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
      onClick={() => onNav("detail", { camera })}
    >
      {/* Image */}
      <div style={{
        background: "rgba(255,255,255,0.95)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: 200,
        padding: 16,
      }}>
        <img
          src={camera.img}
          alt={camera.name}
          onError={e => (e.target.style.display = "none")}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* Info */}
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: "#fff" }}>{camera.name}</div>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12, color: "#fff" }}>
          ฿ {camera.price.toLocaleString()} <span style={{ fontWeight: 400, fontSize: 12, color: "rgba(255,255,255,0.7)" }}>/ วัน</span>
        </div>
        <button
          onClick={e => { e.stopPropagation(); onNav("detail", { camera }); }}
          style={{
            ...S.outlineBtn,
            width: "100%",
            justifyContent: "center",
            fontSize: 13,
            padding: "8px 12px",
            borderRadius: 8,
          }}
        >
          ดูรายละเอียด
        </button>
      </div>
    </div>
  );
}