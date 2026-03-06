import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import { font, C, S } from "../styles";
import Breadcrumb from "../components/Breadcrumb";
import Footer from "../components/Footer";

export default function ProductDetail({ camera, onNav, setCartItems }) {
  const [selImg, setSelImg] = useState(0);
  const [qty, setQty]       = useState(1);

  if (!camera) {
    return (
      <div style={S.page}>
        <p>ไม่พบข้อมูลกล้อง</p>
        <button style={S.primaryBtn} onClick={() => onNav("products")}>กลับ</button>
      </div>
    );
  }

  const images = [camera.img].filter(Boolean);

  const addToCart = () => {
    setCartItems((prev) => {
      const ex = prev.find((i) => i.id === camera.id);
      if (ex) return prev.map((i) => i.id === camera.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...camera, qty, startDate: "08/03/2025", endDate: "10/03/2025", days: 3 }];
    });
  };

  return (
    <div style={{ background: C.bg, fontFamily: font, color: "#fff" }}>
      <div style={{ padding: "40px 60px" }}>
        <Breadcrumb
          items={[
            { label: "หน้าหลัก",       page: "home"     },
            { label: "รายการกล้อง",    page: "products" },
            { label: "รายละเอียดกล้อง" },
          ]}
          onNav={onNav}
        />

        <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
          {/* Images */}
          <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {images.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setSelImg(i)}
                  style={{
                    width: 80, height: 80,
                    background: "rgba(255,255,255,0.9)",
                    borderRadius: 12,
                    overflow: "hidden",
                    cursor: "pointer",
                    border: `2px solid ${selImg === i ? C.accent : "transparent"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: 6, boxSizing: "border-box",
                  }}
                >
                  <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
              ))}
            </div>

            <div
              style={{
                width: 340, height: 320,
                background: "rgba(255,255,255,0.95)",
                borderRadius: 16,
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: 20, boxSizing: "border-box",
              }}
            >
              <img
                src={images[selImg]}
                alt={camera.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Info */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 12, color: C.accent, fontWeight: 600, marginBottom: 8,
                background: "rgba(109,111,255,0.15)",
                display: "inline-block", padding: "4px 12px", borderRadius: 20,
              }}
            >
              {camera.type === "digital" ? "กล้องดิจิตอล" : "กล้องฟิล์ม"}
            </div>

            <h1 style={{ fontSize: 30, fontWeight: 800, margin: "8px 0", color: "#fff" }}>
              {camera.name}
            </h1>

            <div style={{ fontSize: 14, color: camera.available > 0 ? "#6dffa3" : "#ff6b6b", marginBottom: 20 }}>
              ● ว่าง {camera.available} ตัว
            </div>

            <div style={{ fontSize: 42, fontWeight: 800, color: "#fff", marginBottom: 24 }}>
              ฿ {camera.price.toLocaleString()}
              <span style={{ fontSize: 18, fontWeight: 400, color: C.muted, marginLeft: 6 }}>/ วัน</span>
            </div>

            <div style={{ display: "flex", gap: 24, marginBottom: 24, fontSize: 14 }}>
              <span style={{ color: C.muted, minWidth: 70 }}>การจัดส่ง</span>
              <span style={{ color: "#fff" }}>จะได้รับภายใน 2 - 3 วัน</span>
            </div>

            {/* Quantity */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
              <span style={{ color: C.muted, fontSize: 14, minWidth: 70 }}>จำนวน</span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{
                    width: 34, height: 34, borderRadius: 8,
                    border: "1px solid rgba(255,255,255,0.3)",
                    background: "rgba(255,255,255,0.1)", color: "#fff", cursor: "pointer", fontSize: 18,
                  }}
                >
                  -
                </button>
                <span style={{ minWidth: 28, textAlign: "center", fontWeight: 700, fontSize: 16 }}>{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  style={{
                    width: 34, height: 34, borderRadius: 8,
                    border: "1px solid rgba(255,255,255,0.3)",
                    background: "rgba(255,255,255,0.1)", color: "#fff", cursor: "pointer", fontSize: 18,
                  }}
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
              <button style={{ ...S.outlineBtn, borderRadius: 10, padding: "12px 18px", fontSize: 14 }}>
                <Heart size={16} /> เพิ่มรายการโปรด
              </button>
              <button
                style={{ ...S.outlineBtn, borderRadius: 10, padding: "12px 18px", fontSize: 14 }}
                onClick={() => { addToCart(); onNav("cart"); }}
              >
                <ShoppingCart size={16} /> เพิ่มไปยังรถเข็น
              </button>
              <button
                style={{ ...S.primaryBtn, borderRadius: 10, padding: "12px 24px", fontSize: 14 }}
                onClick={() => onNav("datepicker", { camera })}
              >
                เลือกวันเช่า
              </button>
            </div>

            {/* Specs */}
            <div style={{ ...S.card }}>
              <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 14 }}>ข้อมูลสเปค</div>
              <ul style={{ paddingLeft: 18, margin: 0 }}>
                {camera.specs.map((s, i) => (
                  <li key={i} style={{ fontSize: 13, marginBottom: 6, color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}