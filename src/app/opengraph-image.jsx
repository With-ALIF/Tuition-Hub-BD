import { ImageResponse } from "next/og";
export const alt = "Tuition BD - Smart Tuition Management";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";
export default function OpenGraphImage() {
    return new ImageResponse((<div style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)",
            color: "#FFFFFF",
            fontFamily: "sans-serif",
        }}>
        <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 144,
            height: 144,
            borderRadius: 36,
            background: "linear-gradient(135deg, #4F46E5 0%, #312E81 100%)",
            boxShadow: "0 20px 60px rgba(79, 70, 229, 0.45)",
            marginBottom: 32,
        }}>
          <svg width="104" height="104" viewBox="0 0 64 64" fill="none">
            <path d="M32 15L50 23.5L32 32L14 23.5L32 15Z" fill="#FFFFFF"/>
            <path d="M19 28.5L30.5 34V46.5C25.5 45.8 21.5 43.5 19 40.5V28.5Z" fill="#FFFFFF" fillOpacity="0.94"/>
            <path d="M45 28.5L33.5 34V46.5C38.5 45.8 42.5 43.5 45 40.5V28.5Z" fill="#FFFFFF" fillOpacity="0.82"/>
            <path d="M48.5 24.5V34.5" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round"/>
            <circle cx="48.5" cy="36.5" r="2.5" fill="#10B981"/>
          </svg>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.02em" }}>
          Tuition BD
        </div>
        <div style={{
            fontSize: 28,
            color: "#94A3B8",
            marginTop: 12,
        }}>
          Smart Student, Attendance &amp; Tuition Fee Management
        </div>
      </div>), { ...size });
}
