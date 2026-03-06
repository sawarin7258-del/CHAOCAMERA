export const font = "'Sarabun','Noto Sans Thai',sans-serif";

export const C = {
  bg: "linear-gradient(135deg, #4a4e8a 0%, #3d4070 50%, #353761 100%)",
bgAlt: "linear-gradient(135deg, #6b72b5 0%, #4a4e8a 60%, #6f7088 100%)",
  card: "rgba(255,255,255,0.08)",
  cardBorder: "rgba(255,255,255,0.15)",
  accent: "#6d6fff",
  accentDark: "#5558e0",
  white: "#fff",
  muted: "rgba(255,255,255,0.55)",
  inputBg: "rgba(255,255,255,0.1)",
};

export const S = {
  page: {
    minHeight: "calc(100vh - 72px)",
    background: C.bg,
    padding: "40px 60px",
    fontFamily: font,
    color: "#fff",
  },
  card: {
    background: C.card,
    border: `1px solid ${C.cardBorder}`,
    borderRadius: 14,
    padding: 20,
  },
  input: {
    background: C.inputBg,
    border: `1px solid ${C.cardBorder}`,
    borderRadius: 10,
    color: "#fff",
    padding: "10px 14px",
    fontSize: 14,
    fontFamily: font,
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  },
  primaryBtn: {
    background: C.accent,
    border: "none",
    borderRadius: 10,
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
    padding: "12px 24px",
    fontSize: 14,
    fontFamily: font,
  },
  outlineBtn: {
    background: "transparent",
    border: `1px solid ${C.cardBorder}`,
    borderRadius: 10,
    color: "#fff",
    fontWeight: 500,
    cursor: "pointer",
    padding: "12px 20px",
    fontSize: 14,
    fontFamily: font,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
};

export const BANKS = [
  { id: "kasikorn", name: "ธนาคารกสิกรไทย",  short: "KBANK",     color: "#1a9e4a", icon: "🏦", accountName: "นายชาตรี", accountNo: "012-7-12712-7" },
  { id: "scb",      name: "ธนาคารไทยพาณิชย์", short: "SCB",       color: "#4a2382", icon: "🏛️", accountName: "นายชาตรี", accountNo: "456-3-89012-3" },
  { id: "bbl",      name: "ธนาคารกรุงเทพ",    short: "BBL",       color: "#1a3a8a", icon: "🏢", accountName: "นายชาตรี", accountNo: "789-0-34567-8" },
  { id: "promptpay",name: "พร้อมเพย์",         short: "PromptPay", color: "#0a5fa8", icon: "📱", accountName: "นายชาตรี", accountNo: "0812712712"   },
];