import { useState } from "react";
import { font, C, S } from "../styles";
import Breadcrumb from "../components/Breadcrumb";
import Footer from "../components/Footer";

const DAYS_HDR   = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS_NAME = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function DatePicker({ camera, onNav, setCartItems }) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear,  setViewYear]  = useState(today.getFullYear());
  const [startDate, setStartDate] = useState(null);
  const [endDate,   setEndDate]   = useState(null);

  if (!camera) return <div style={S.page}><p>ไม่พบข้อมูลกล้อง</p></div>;

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay    = new Date(viewYear, viewMonth, 1).getDay();

  const fmt = (d) =>
    d
      ? `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`
      : "";

  const days  = endDate ? Math.ceil((endDate - startDate) / 86400000) : 0;
  const total = days * camera.price;

  const handleDay = (day) => {
    const clicked = new Date(viewYear, viewMonth, day);
    if (!startDate || (startDate && endDate)) { setStartDate(clicked); setEndDate(null); }
    else if (clicked < startDate) { setStartDate(clicked); setEndDate(null); }
    else setEndDate(clicked);
  };

  const isStart   = (day) => startDate && new Date(viewYear, viewMonth, day).toDateString() === startDate.toDateString();
  const isEnd     = (day) => endDate   && new Date(viewYear, viewMonth, day).toDateString() === endDate.toDateString();
  const isInRange = (day) => {
    if (!startDate || !endDate) return false;
    const d = new Date(viewYear, viewMonth, day);
    return d > startDate && d < endDate;
  };

  const addToCart = () => {
    if (!startDate || !endDate) return;
    setCartItems((prev) => {
      const ex = prev.find((i) => i.id === camera.id);
      if (ex)
        return prev.map((i) =>
          i.id === camera.id ? { ...i, startDate: fmt(startDate), endDate: fmt(endDate), days } : i
        );
      return [...prev, { ...camera, qty: 1, startDate: fmt(startDate), endDate: fmt(endDate), days }];
    });
    onNav("cart");
  };

  return (
    <div style={{ background: C.bg, fontFamily: font, color: "#fff" }}>
      <div style={{ padding: "40px 60px" }}>
        <Breadcrumb
          items={[
            { label: "หน้าหลัก",          page: "home"       },
            { label: "รายการกล้อง",       page: "products"   },
            { label: "รายละเอียดกล้อง",   page: "detail",  data: { camera } },
            { label: "คำนวณราคา" },
          ]}
          onNav={onNav}
        />

        <div style={{ display: "flex", gap: 40, alignItems: "flex-start", justifyContent: "center" }}>
          {/* Camera image */}
          <div
            style={{
              width: 300, flexShrink: 0,
              background: "rgba(255,255,255,0.92)",
              borderRadius: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
              padding: 24, boxSizing: "border-box", minHeight: 260,
            }}
          >
            <img
              src={camera.img}
              alt={camera.name}
              style={{ width: "100%", objectFit: "contain", maxHeight: 220 }}
            />
          </div>

          {/* Calendar */}
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: 28,
              color: "#222",
              minWidth: 320,
              boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            }}
          >
            {/* Month/Year header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <button
                onClick={() => {
                  if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
                  else setViewMonth((m) => m - 1);
                }}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#555" }}
              >
                ‹
              </button>
              <div style={{ display: "flex", gap: 8 }}>
                <select
                  value={viewMonth}
                  onChange={(e) => setViewMonth(+e.target.value)}
                  style={{ border: "1px solid #ddd", borderRadius: 6, padding: "4px 8px", fontSize: 13 }}
                >
                  {MONTHS_NAME.map((m, i) => <option key={i} value={i}>{m.slice(0, 3)}</option>)}
                </select>
                <select
                  value={viewYear}
                  onChange={(e) => setViewYear(+e.target.value)}
                  style={{ border: "1px solid #ddd", borderRadius: 6, padding: "4px 8px", fontSize: 13 }}
                >
                  {Array.from({ length: 5 }, (_, i) => today.getFullYear() + i).map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => {
                  if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
                  else setViewMonth((m) => m + 1);
                }}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: "#555" }}
              >
                ›
              </button>
            </div>

            {/* Day headers */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", marginBottom: 8 }}>
              {DAYS_HDR.map((d) => (
                <div key={d} style={{ textAlign: "center", fontSize: 12, color: "#999", fontWeight: 600, padding: "4px 0" }}>
                  {d}
                </div>
              ))}
            </div>

            {/* Days */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
              {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                const s = isStart(day), e = isEnd(day), r = isInRange(day);
                return (
                  <div
                    key={day}
                    onClick={() => handleDay(day)}
                    style={{
                      textAlign: "center",
                      padding: "8px 4px",
                      borderRadius: 8,
                      fontSize: 13,
                      cursor: "pointer",
                      fontWeight: (s || e) ? 700 : 400,
                      background: (s || e) ? "#1a1a3e" : r ? "#e8e8ff" : "transparent",
                      color: (s || e) ? "#fff" : r ? "#3030a0" : "#333",
                    }}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          <div style={{ ...S.card, minWidth: 220 }}>
            {startDate && endDate ? (
              <>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>สรุปการเช่า</div>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 6 }}>
                  วันเริ่ม: <span style={{ color: "#fff", fontWeight: 600 }}>{fmt(startDate)}</span>
                </div>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 6 }}>
                  วันสิ้นสุด: <span style={{ color: "#fff", fontWeight: 600 }}>{fmt(endDate)}</span>
                </div>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
                  จำนวน: <span style={{ color: "#fff", fontWeight: 600 }}>{days} วัน</span>
                </div>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: 16, marginBottom: 16 }}>
                  <div style={{ fontSize: 13, color: C.muted, marginBottom: 4 }}>ราคารวม</div>
                  <div style={{ fontSize: 28, fontWeight: 800 }}>฿{total.toLocaleString()}</div>
                </div>
                <button
                  onClick={addToCart}
                  style={{ ...S.primaryBtn, width: "100%", borderRadius: 10, padding: 14 }}
                >
                  เพิ่มในรถเข็น
                </button>
              </>
            ) : (
              <div style={{ color: C.muted, fontSize: 13, textAlign: "center", padding: "20px 0" }}>
                เลือกวันเริ่มต้น<br />และวันสิ้นสุดการเช่า
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}