"use client";

type Props = {
  children: React.ReactNode;
  className?: string;
  width?: string;
  height?: string;
};

export default function Card({ children, className = "", width = "w-80", height = "h-110" }: Props) {
  return (
    <div
      className={`flex-shrink-0 ${width} ${height} bg-white rounded-2xl shadow-sm cursor-pointer ${className}`}
      style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-8px) rotate(2deg)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0) rotate(0deg)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {children}
    </div>
  );
}