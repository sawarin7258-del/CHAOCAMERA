// src/pages/ProductDetail.jsx
import { useState } from "react";
import { S, ACCENT } from "../styles.js";
import Breadcrumb from "../components/Breadcrumb";

export default function ProductDetail({ camera, onNav, setCartItems }) {
  const [selImg, setSelImg] = useState(0);
  const [qty, setQty] = useState(1);

  if (!camera) return (
    <div style={S.page}>
      <p>ไม่พบข้อมูลกล้อง</p>
      <button style={S.primaryBtn} onClick={() => onNav("products")}>กลับ</button>
    </div>
  );

  const images = [camera.img, camera.img2].filter(Boolean);

  const addToCart = () => {
    setCartItems(prev => {
      const ex = prev.find(i => i.id === camera.id);
      if (ex) return prev.map(i => i.id === camera.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...camera, qty, startDate: "08/03/2025", endDate: "10/03/2025", days: 3 }];
    });
  };

  return (
    <div style={S.page}>
      <Breadcrumb
        items={[
          { label: "หน้าหลัก", page: "home" },
          { label: "รายการกล้อง", page: "products" },
          { label: "รายละเอียดกล้อง" },
        ]}
        onNav={onNav}
      />

      <div style={{ display: "flex", gap: 48, alignItems: "flex-start" }}>
        {/* Left: Images */}
        <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
          {/* Thumbnails */}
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
                  border: `2px solid ${selImg === i ? ACCENT : "transparent"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  padding: 6,
                  boxSizing: "border-box",
                }}
              >
                <img src={img} alt="" onError={e => (e.target.style.display = "none")}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div style={{
            width: 340, height: 300,
            background: "rgba(255,255,255,0.92)",
            borderRadius: 16,
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: 20, boxSizing: "border-box",
          }}>
            <img
              src={images[selImg]}
              alt={camera.name}
              onError={e => (e.target.style.display = "none")}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
        </div>

        {/* Right: Info */}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 8px 0", color: "#fff" }}>{camera.name}</h1>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>
            ว่าง {camera.available} ตัว
          </div>

          <div style={{ fontSize: 38, fontWeight: 800, color: "#fff", marginBottom: 24 }}>
            ฿ {camera.price.toLocaleString()}
            <span style={{ fontSize: 18, fontWeight: 400, color: "rgba(255,255,255,0.7)", marginLeft: 6 }}>/ วัน</span>
          </div>

          {/* Delivery */}
          <div style={{ display: "flex", gap: 24, marginBottom: 24, fontSize: 14 }}>
            <span style={{ color: "rgba(255,255,255,0.5)", minWidth: 70 }}>การจัดส่ง</span>
            <span style={{ color: "#fff" }}>จะได้รับภายใน 2 - 3 วัน</span>
          </div>

          {/* Quantity */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, minWidth: 70 }}>จำนวน</span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button
                style={{
                  ...S.qtyBtn,
                  width: 34, height: 34, borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.3)",
                  background: "rgba(255,255,255,0.1)",
                }}
                onClick={() => setQty(q => Math.max(1, q - 1))}
              >-</button>
              <span style={{ minWidth: 28, textAlign: "center", fontWeight: 700, fontSize: 16 }}>{qty}</span>
              <button
                style={{
                  ...S.qtyBtn,
                  width: 34, height: 34, borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.3)",
                  background: "rgba(255,255,255,0.1)",
                }}
                onClick={() => setQty(q => q + 1)}
              >+</button>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
            <button style={{ ...S.outlineBtn, borderRadius: 10, padding: "12px 18px", fontSize: 14 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              เพิ่มรายการโปรด
            </button>
            <button
              style={{ ...S.outlineBtn, borderRadius: 10, padding: "12px 18px", fontSize: 14 }}
              onClick={() => { addToCart(); onNav("cart"); }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              เพิ่มไปยังรถเข็น
            </button>
            <button
              style={{ ...S.primaryBtn, borderRadius: 10, padding: "12px 24px", fontSize: 14 }}
              onClick={() => { addToCart(); onNav("checkout"); }}
            >
              เช่าทันที
            </button>
          </div>

          {/* Specs */}
          <div style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 12,
            padding: "16px 20px",
          }}>
            <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 14 }}>ข้อมูลสเปค</div>
            <ul style={{ paddingLeft: 18, margin: 0 }}>
              {camera.specs.map((s, i) => (
                <li key={i} style={{ fontSize: 13, marginBottom: 6, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>{s}</li>
              ))}
            </ul>
            <div style={{ color: ACCENT, fontSize: 13, marginTop: 12, cursor: "pointer", fontWeight: 600 }}>ดูเพิ่มเติม</div>
          </div>
        </div>
      </div>
    </div>
  );
}