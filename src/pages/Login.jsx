import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { font, C, S } from "../styles";
import Footer from "../components/Footer";

export default function Login({ onNav }) {
  const [email,    setEmail]   = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]  = useState(false);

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
            width: 460,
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
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: 2, marginBottom: 6 }}>
              CHAOCAMERA
            </div>
            <div style={{ color: C.muted, fontSize: 14 }}>เข้าสู่ระบบ</div>
          </div>

          {/* Form */}
          <div style={{ background: "rgba(141,149,199,0.4)", padding: 28, borderRadius: 12 }}>
            {/* Email */}
            <div style={{ fontSize: 13, marginBottom: 6, fontWeight: 600 }}>อีเมล</div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "rgba(154,161,208,0.4)",
                padding: "10px 14px",
                borderRadius: 10,
                marginBottom: 16,
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <Mail size={16} color={C.muted} />
              <input
                type="email"
                placeholder="user@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
            </div>

            {/* Password */}
            <div style={{ fontSize: 13, marginBottom: 6, fontWeight: 600 }}>รหัสผ่าน</div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                background: "rgba(154,161,208,0.4)",
                padding: "10px 14px",
                borderRadius: 10,
                marginBottom: 16,
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <Lock size={16} color={C.muted} />
              <input
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              <div
                onClick={() => setShowPw(!showPw)}
                style={{ cursor: "pointer", color: C.muted }}
              >
                {showPw ? <Eye size={16} /> : <EyeOff size={16} />}
              </div>
            </div>

            <button
              onClick={() => onNav("home")}
              style={{
                ...S.primaryBtn,
                width: "100%",
                padding: 14,
                borderRadius: 10,
                fontSize: 15,
                background: "#3d4280",
              }}
            >
              เข้าสู่ระบบ
            </button>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 12,
                fontSize: 13,
                color: C.muted,
              }}
            >
              <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                <input type="checkbox" defaultChecked /> จำรหัสผ่าน
              </label>
              <span style={{ cursor: "pointer" }}>ลืมรหัสผ่าน?</span>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: C.muted }}>
            ยังไม่มีบัญชีใช่หรือไม่?{" "}
            <span
              onClick={() => onNav("register")}
              style={{ color: "#fff", fontWeight: 700, cursor: "pointer" }}
            >
              สมัครสมาชิก
            </span>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}