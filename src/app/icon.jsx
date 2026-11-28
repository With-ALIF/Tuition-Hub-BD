import { ImageResponse } from "next/og";
export const size = {
    width: 192,
    height: 192,
};
export const contentType = "image/png";
export default function Icon() {
    return new ImageResponse((<div style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #4F46E5 0%, #312E81 100%)",
            borderRadius: 48,
        }}>
        <svg width="144" height="144" viewBox="0 0 64 64" fill="none">
          <path d="M32 15L50 23.5L32 32L14 23.5L32 15Z" fill="#FFFFFF"/>
          <path d="M19 28.5L30.5 34V46.5C25.5 45.8 21.5 43.5 19 40.5V28.5Z" fill="#FFFFFF" fillOpacity="0.94"/>
          <path d="M45 28.5L33.5 34V46.5C38.5 45.8 42.5 43.5 45 40.5V28.5Z" fill="#FFFFFF" fillOpacity="0.82"/>
          <path d="M48.5 24.5V34.5" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round"/>
          <circle cx="48.5" cy="36.5" r="2.5" fill="#10B981"/>
        </svg>
      </div>), { ...size });
}
