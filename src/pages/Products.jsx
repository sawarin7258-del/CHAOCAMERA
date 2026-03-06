import { useState } from "react";
import { Search, Check } from "lucide-react";
import { font, C, S } from "../styles";
import { cameras } from "../data/cameras";
import CameraCard from "../components/CameraCard";
import Breadcrumb from "../components/Breadcrumb";
import Footer from "../components/Footer";

const PER_PAGE = 6;

export default function Products({ onNav, filterTypeInit }) {
  const [search, setSearch]           = useState("");
  const [filterType, setFilterType]   = useState(filterTypeInit || "");
  const [filterStatus, setFilterStatus] = useState("available");
  const [maxPrice, setMaxPrice]       = useState(10000);
  const [page, setPage]               = useState(1);

  const filtered = cameras.filter((c) => {
    if (filterType && c.type !== filterType) return false;
    if (filterStatus === "available"   && c.status !== "available")   return false;
    if (filterStatus === "unavailable" && c.status !== "unavailable") return false;
    if (c.price > maxPrice) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const pages = Math.ceil(filtered.length / PER_PAGE);
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div style={{ background: C.bg, fontFamily: font, color: "#fff" }}>
      <div style={{ padding: "40px 60px" }}>
        <Breadcrumb
          items={[{ label: "หน้าหลัก", page: "home" }, { label: "รายการกล้อง" }]}
          onNav={onNav}
        />

        <div style={{ display: "flex", gap: 28 }}>
          {/* Grid */}
          <div style={{ flex: 1 }}>
            {/* Search */}
            <div style={{ marginBottom: 24, position: "relative" }}>
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                placeholder="ค้นหากล้อง..."
                style={{ ...S.input, paddingLeft: 44, paddingRight: 20 }}
              />
              <Search
                size={16}
                color={C.muted}
                style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
              {shown.map((c) => <CameraCard key={c.id} camera={c} onNav={onNav} />)}
            </div>

            {shown.length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 0", color: C.muted }}>
                ไม่พบกล้องที่ค้นหา
              </div>
            )}

            {/* Pagination */}
            {pages > 1 && (
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32 }}>
                {[
                  { label: "‹", val: Math.max(1, page - 1) },
                  ...Array.from({ length: pages }, (_, i) => ({ label: String(i + 1), val: i + 1 })),
                  { label: "›", val: Math.min(pages, page + 1) },
                ].map(({ label, val }, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(val)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background:
                        page === val && label !== "‹" && label !== "›"
                          ? C.accent
                          : "rgba(255,255,255,0.1)",
                      border: `1px solid ${page === val ? C.accent : "rgba(255,255,255,0.2)"}`,
                      color: "#fff",
                      cursor: "pointer",
                      fontFamily: font,
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ width: 230, flexShrink: 0 }}>
            <div style={{ ...S.card }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 20,
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                ตัวกรอง <span>≡</span>
              </div>

              {/* Type */}
              <div style={{ marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>ประเภท</div>
                {[["digital", "กล้องดิจิตอล"], ["film", "กล้องฟิล์ม"]].map(([v, l]) => (
                  <label key={v} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 13, cursor: "pointer" }}>
                    <div
                      onClick={() => { setFilterType(filterType === v ? "" : v); setPage(1); }}
                      style={{
                        width: 18, height: 18, borderRadius: 4,
                        border: `2px solid ${filterType === v ? C.accent : "rgba(255,255,255,0.4)"}`,
                        background: filterType === v ? C.accent : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      }}
                    >
                      {filterType === v && <Check size={10} color="#fff" />}
                    </div>
                    <span onClick={() => { setFilterType(filterType === v ? "" : v); setPage(1); }}>{l}</span>
                  </label>
                ))}
              </div>

              {/* Price */}
              <div style={{ marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>ช่วงราคา (บาท)</div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 8, color: C.muted }}>
                  <span>฿0</span><span>฿{maxPrice.toLocaleString()}</span>
                </div>
                <input
                  type="range" min={0} max={10000} value={maxPrice}
                  onChange={(e) => { setMaxPrice(+e.target.value); setPage(1); }}
                  style={{ width: "100%", accentColor: C.accent }}
                />
              </div>

              {/* Status */}
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>สถานะ</div>
                {[["available", "ว่างให้เช่า"], ["unavailable", "ไม่ว่าง"]].map(([v, l]) => (
                  <label key={v} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 13, cursor: "pointer" }}>
                    <div
                      onClick={() => { setFilterStatus(filterStatus === v ? "" : v); setPage(1); }}
                      style={{
                        width: 18, height: 18, borderRadius: 4,
                        border: `2px solid ${filterStatus === v ? C.accent : "rgba(255,255,255,0.4)"}`,
                        background: filterStatus === v ? C.accent : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                      }}
                    >
                      {filterStatus === v && <Check size={10} color="#fff" />}
                    </div>
                    <span onClick={() => { setFilterStatus(filterStatus === v ? "" : v); setPage(1); }}>{l}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}