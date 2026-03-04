import canonR6 from "../assets/images/canr6.png";

export default function Home({ onNav }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #3a3d6b 0%, #2d3047 50%, #252840 100%)",
        minHeight: "calc(100vh - 72px)",
        fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif",
      }}
    >
      {/* Hero Section */}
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
        {/* Background Circle */}
        <div
          style={{
            position: "absolute",
            right: 120,
            top: "50%",
            transform: "translateY(-50%)",
            width: 460,
            height: 460,
            background: "rgba(255,255,255,0.05)",
            borderRadius: "50%",
            zIndex: 0,
          }}
        />

        {/* Text Section */}
        <div style={{ flex: 1, maxWidth: 520, zIndex: 1 }}>
          <h1
            style={{
              fontSize: 44,
              fontWeight: 800,
              lineHeight: 1.3,
              color: "#fff",
              marginBottom: 20,
            }}
          >
            เช่ากล้องคุณภาพ<br />สำหรับทุกช่วงเวลาสำคัญ
          </h1>

          <p
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.75)",
              maxWidth: 440,
              marginBottom: 36,
              lineHeight: 1.8,
            }}
          >
            เลือกเช่ากล้องดิจิทัลและกล้องฟิล์มได้ง่าย ๆ ผ่านระบบออนไลน์<br />
            จองสะดวก ชำระเงินปลอดภัย ติดตามสถานะได้ครบจบในที่เดียว
          </p>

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
              fontFamily: "'Sarabun', sans-serif",
            }}
          >
            เช่าตอนนี้
          </button>
        </div>

        {/* Image Section */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1,
          }}
        >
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

            {/* ✅ ใช้ตัวแปรที่ import มา */}
            <img
              src={canonR6}
              alt="Canon R6"
              style={{
                width: 420,
                objectFit: "contain",
                filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.4))",
                position: "relative",
              }}
            />
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div
        style={{
          padding: "0 80px 60px",
          display: "flex",
          gap: 24,
        }}
      >
        {[
          {
            label: "Digital Camera",
            sub: "กล้องดิจิตอล",
            img: "https://www.bhphotovideo.com/images/images2500x2500/canon_4082c002_powershot_g7_x_mark_1481215.jpg",
            type: "digital",
          },
          {
            label: "Film Camera",
            sub: "กล้องฟิล์ม",
            img: "https://www.bhphotovideo.com/images/images2500x2500/leica_10557_m6_rangefinder_camera_1716940.jpg",
            type: "film",
          },
        ].map((c) => (
          <div
            key={c.type}
            onClick={() => onNav("products", { filterType: c.type })}
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              gap: 20,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.16)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
            }
          >
            <div
              style={{
                width: 72,
                height: 72,
                background: "rgba(255,255,255,0.15)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <img
                src={c.img}
                alt={c.label}
                style={{ width: 56, height: 56, objectFit: "contain" }}
              />
            </div>

            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 17,
                  color: "#fff",
                  marginBottom: 4,
                }}
              >
                {c.label}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                {c.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}