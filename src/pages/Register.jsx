import { useState } from "react";
import { Mail, Lock, Check, AlertCircle } from "lucide-react";
import { font, C, S } from "../styles";
import Footer from "../components/Footer";

export default function Register({ onNav }) {
  const [email,  setEmail]  = useState("");
  const [pw,     setPw]     = useState("");
  const [pw2,    setPw2]    = useState("");
  const [agreed, setAgreed] = useState(false);

  const emailOk = email.includes("@") && email.length > 5;
  const pwOk    = pw.length >= 8;
  const pw2Ok   = pw === pw2 && pw.length > 0;

  const fields = [
    {
      label: "อีเมล",
      type: "email",
      val: email,
      set: setEmail,
      ok: emailOk,
      placeholder: "user@exemple.com",
      icon: <Mail size={16} color={C.muted} />,
    },
    {
      label: "รหัสผ่าน",
      type: "password",
      val: pw,
      set: setPw,
      ok: pwOk,
      placeholder: "••••••••",
      icon: <Lock size={16} color={C.muted} />,
    },
    {
      label: "ยืนยันรหัสผ่าน",
      type: "password",
      val: pw2,
      set: setPw2,
      ok: pw2Ok,
      err: pw2.length > 0 && !pw2Ok,
      placeholder: "••••••••",
      icon: <Lock size={16} color={C.muted} />,
    },
  ];

  return (
    <div style={{ background: C.bgAlt, fontFamily: font, display: "flex", flexDirection: "column" }}>
      <div
        style={{
          minHeight: "calc(100vh - 72px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 480,
            background: "rgba(126,134,184,0.5)",
            backdropFilter: "blur(20px)",
            borderRadius: 16,
            padding: 40,
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            color: "#fff",
          }}
        >
          {/* Title */}
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: 2, marginBottom: 6 }}>
              CHAOCAMERA
            </div>
            <div style={{ color: C.muted, fontSize: 14 }}>สมัครสมาชิก</div>
          </div>

          {/* Form */}
          <div style={{ background: "rgba(141,149,199,0.4)", padding: 28, borderRadius: 12 }}>
            {fields.map((f) => (
              <div key={f.label} style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 13, marginBottom: 6, fontWeight: 600 }}>{f.label}</div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    background: "rgba(154,161,208,0.4)",
                    padding: "10px 14px",
                    borderRadius: 10,
                    border: `1px solid ${
                      f.err ? "#ff6b6b" : f.ok ? "#6dffa3" : "rgba(255,255,255,0.2)"
                    }`,
                  }}
                >
                  {f.icon}
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#fff",
                      outline: "none",
                      marginLeft: 10,
                      flex: 1,
                      fontSize: 14,
                      fontFamily: font,
                    }}
                  />
                  {f.ok  && <Check size={16} color="#6dffa3" />}
                  {f.err && <AlertCircle size={16} color="#ff6b6b" />}
                </div>
                {f.err && (
                  <div style={{ color: "#ff6b6b", fontSize: 12, marginTop: 4 }}>
                    ! รหัสผ่านไม่ตรงกัน
                  </div>
                )}
              </div>
            ))}

            <label
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                fontSize: 13,
                color: C.muted,
                cursor: "pointer",
                marginBottom: 4,
              }}
            >
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ marginTop: 2 }}
              />
              ยอมรับเงื่อนไขและนโยบายความเป็นส่วนตัวของ CHAOCAMERA
            </label>

            <button
              onClick={() => onNav("home")}
              disabled={!emailOk || !pwOk || !pw2Ok || !agreed}
              style={{
                ...S.primaryBtn,
                width: "100%",
                padding: 14,
                borderRadius: 10,
                fontSize: 15,
                marginTop: 16,
                background: "#3d4280",
                opacity: !emailOk || !pwOk || !pw2Ok || !agreed ? 0.5 : 1,
              }}
            >
              สมัครสมาชิก
            </button>
          </div>

          <div style={{ textAlign: "center", marginTop: 16, fontSize: 14, color: C.muted }}>
            มีบัญชีผู้ใช้แล้ว?{" "}
            <span
              onClick={() => onNav("login")}
              style={{ color: "#fff", fontWeight: 700, cursor: "pointer" }}
            >
              เข้าสู่ระบบ
            </span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}