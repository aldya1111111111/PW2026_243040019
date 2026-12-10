// components/KartunGambar.jsx
"use client";

import { useEffect, useState } from "react";

export default function KartunGambar({
  judul = "Kartun",
  ikon = "🎬",
  tahun = "",
  rating = "",
  gradien = ["#6366f1", "#9333ea"],
  gambar = "",
  height = 150
}) {
  const [warnaAwal, warnaAkhir] = Array.isArray(gradien)
    ? gradien
    : ["#6366f1", "#9333ea"];

  const svgDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${warnaAwal}" />
          <stop offset="100%" stop-color="${warnaAkhir}" />
        </linearGradient>
      </defs>
      <rect width="600" height="320" fill="url(#bg)" />
      <!-- Dekorasi awan & lingkaran ala dunia kartun -->
      <circle cx="85" cy="65" r="42" fill="#ffffff" fill-opacity="0.18" />
      <circle cx="120" cy="75" r="30" fill="#ffffff" fill-opacity="0.18" />
      <circle cx="515" cy="70" r="55" fill="#fde047" fill-opacity="0.22" />
      <circle cx="530" cy="255" r="65" fill="#ffffff" fill-opacity="0.14" />
      <!-- Karakter / Ikon Tengah -->
      <text x="300" y="185" font-size="112" text-anchor="middle" dominant-baseline="middle">${ikon}</text>
      <!-- Label bawah -->
      <rect x="24" y="258" width="552" height="40" rx="20" fill="#0f172a" fill-opacity="0.45" />
      <text x="300" y="284" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="bold" text-anchor="middle">${judul.replace(/&/g, "&").replace(/</g, "<")}</text>
    </svg>
  `)}`;

  const [srcAktif, setSrcAktif] = useState(gambar || svgDataUrl);

  useEffect(() => {
    setSrcAktif(gambar || svgDataUrl);
  }, [gambar, svgDataUrl]);

  return (
    <div
      style={{
        position: "relative",
        height: `${height}px`,
        borderRadius: "0.75rem",
        overflow: "hidden",
        border: "2px solid rgba(255,255,255,0.28)",
        marginBottom: "0.75rem",
        backgroundColor: "#1e293b"
      }}
    >
      <img
        src={srcAktif}
        alt={judul}
        onError={() => setSrcAktif(svgDataUrl)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block"
        }}
      />

      {(tahun || rating) && (
        <div
          style={{
            position: "absolute",
            top: "0.5rem",
            right: "0.5rem",
            display: "flex",
            gap: "0.35rem"
          }}
        >
          {tahun && (
            <span
              style={{
                background: "rgba(15, 23, 42, 0.75)",
                color: "#7dd3fc",
                padding: "0.15rem 0.55rem",
                borderRadius: "9999px",
                fontSize: "0.72rem",
                fontWeight: 800
              }}
            >
              {tahun}
            </span>
          )}
          {rating && (
            <span
              style={{
                background: "rgba(15, 23, 42, 0.75)",
                color: "#fde047",
                padding: "0.15rem 0.55rem",
                borderRadius: "9999px",
                fontSize: "0.72rem",
                fontWeight: 800
              }}
            >
              ⭐ {rating}
            </span>
          )}
        </div>
      )}
    </div>
  );
}