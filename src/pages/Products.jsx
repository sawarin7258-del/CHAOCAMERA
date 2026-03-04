// src/pages/Products.jsx
import { useState } from "react";
import { S, ACCENT } from "../styles.js";
import CameraCard from "../components/CameraCard";
import Breadcrumb from "../components/Breadcrumb";
import { cameras } from "../data";

const PER_PAGE = 6;

export default function Products({ onNav, filterTypeInit }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState(filterTypeInit || "");
  const [filterStatus, setFilterStatus] = useState("available");
  const [maxPrice, setMaxPrice] = useState(10000);
  const [page, setPage] = useState(1);

  const filtered = cameras.filter(c => {
    if (filterType && c.type !== filterType) return false;
    if (filterStatus === "available" && c.status !== "available") return false;
    if (filterStatus === "unavailable" && c.status !== "unavailable") return false;
    if (c.price > maxPrice) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const pages = Math.ceil(filtered.length / PER_PAGE);
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div style={S.page}>
      <Breadcrumb
        items={[{ label: "หน้าหลัก", page: "home" }, { label: "รายการกล้อง" }]}
        onNav={onNav}
      />

      <div style={{ display: "flex", gap: 28 }}>
        {/* Camera Grid */}
        <div style={{ flex: 1 }}>
          {/* Search */}
          <div style={{ marginBottom: 24, position: "relative" }}>
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="ค้นหา"
              style={{
                ...S.input,
                paddingLeft: 20,
                paddingRight: 48,
                fontSize: 14,
                width: "100%",
              }}
            />
            <span style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.5)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </span>
          </div>

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
            {shown.map(c => <CameraCard key={c.id} camera={c} onNav={onNav} />)}
          </div>

          {shown.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "rgba(255,255,255,0.5)" }}>
              ไม่พบกล้องที่ค้นหา
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 32, alignItems: "center" }}>
              <PagBtn onClick={() => setPage(p => Math.max(1, p - 1))}>‹</PagBtn>
              {Array.from({ length: pages }, (_, i) => (
                <PagBtn
                  key={i}
                  active={page === i + 1}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </PagBtn>
              ))}
              <PagBtn onClick={() => setPage(p => Math.min(pages, p + 1))}>›</PagBtn>
            </div>
          )}
        </div>

        {/* Sidebar Filter */}
        <div style={{ width: 230, flexShrink: 0 }}>
          <div style={S.filterCard}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>ตัวกรอง</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </div>

            {/* Type */}
            <FilterSection title="ประเภท">
              {[["digital", "กล้องดิจิตอล"], ["film", "กล้องฟิล์ม"]].map(([v, l]) => (
                <CheckboxItem
                  key={v}
                  label={l}
                  checked={filterType === v}
                  onChange={() => { setFilterType(filterType === v ? "" : v); setPage(1); }}
                />
              ))}
            </FilterSection>

            {/* Price */}
            <FilterSection title={`ช่วงราคา (บาท)`}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 8, color: "rgba(255,255,255,0.6)" }}>
                <span>฿0</span><span>฿{maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range" min={0} max={10000} value={maxPrice}
                onChange={e => { setMaxPrice(+e.target.value); setPage(1); }}
                style={{ width: "100%", accentColor: ACCENT }}
              />
            </FilterSection>

            {/* Status */}
            <FilterSection title="สถานะ" last>
              {[["available", "ว่างให้เช่า"], ["unavailable", "ไม่ว่าง"]].map(([v, l]) => (
                <CheckboxItem
                  key={v}
                  label={l}
                  checked={filterStatus === v}
                  onChange={() => { setFilterStatus(filterStatus === v ? "" : v); setPage(1); }}
                />
              ))}
            </FilterSection>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSection({ title, children, last }) {
  return (
    <div style={{ marginBottom: last ? 0 : 20, paddingBottom: last ? 0 : 20, borderBottom: last ? "none" : "1px solid rgba(255,255,255,0.1)" }}>
      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: "#fff" }}>{title}</div>
      {children}
    </div>
  );
}

function CheckboxItem({ label, checked, onChange }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, fontSize: 13, cursor: "pointer", color: "rgba(255,255,255,0.85)" }}>
      <div
        onClick={onChange}
        style={{
          width: 18, height: 18, borderRadius: 4,
          border: `2px solid ${checked ? "#6d6fff" : "rgba(255,255,255,0.4)"}`,
          background: checked ? "#6d6fff" : "transparent",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, cursor: "pointer", transition: "all 0.15s",
        }}
      >
        {checked && <svg width="10" height="10" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>}
      </div>
      <span onClick={onChange}>{label}</span>
    </label>
  );
}

function PagBtn({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 36, height: 36, borderRadius: 8,
        background: active ? ACCENT : "rgba(255,255,255,0.12)",
        border: `1px solid ${active ? ACCENT : "rgba(255,255,255,0.2)"}`,
        color: "#fff",
        cursor: "pointer",
        fontWeight: active ? 700 : 400,
        fontSize: 14,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      {children}
    </button>
  );
}