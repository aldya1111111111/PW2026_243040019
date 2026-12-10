// components/Navbar.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [kataKunci, setKataKunci] = useState("");
  const router = useRouter();

  function handleCari(e) {
    e.preventDefault();
    const query = kataKunci.trim();
    if (!query) {
      router.push("/film");
      return;
    }
    router.push(`/film?q=${encodeURIComponent(query)}`);
  }

  return (
    <header
      style={{
        position: "relative",
        zIndex: 30,
        width: "100%",
        padding: "16px 16px 0"
      }}
    >
      <nav
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          padding: "8px 16px",
          background: "transparent",
          border: "none",
          boxShadow: "none"
        }}
      >
        {/* Kiri: Brand */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            color: "#ffffff",
            fontWeight: 800,
            letterSpacing: "0.06em",
            fontSize: "0.95rem",
            whiteSpace: "nowrap"
          }}
        >
          <span
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "9999px",
              background: "rgba(255, 255, 255, 0.18)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.85rem"
            }}
          >
            🎬
          </span>
          <span>KARTUN</span>
        </Link>

        {/* Tengah: Search Bar Kapsul */}
        <form
          onSubmit={handleCari}
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: "360px",
            padding: "7px 14px",
            borderRadius: "9999px",
            background: "rgba(255, 255, 255, 0.16)",
            border: "1px solid rgba(255, 255, 255, 0.16)"
          }}
        >
          <input
            type="text"
            value={kataKunci}
            onChange={(e) => setKataKunci(e.target.value)}
            placeholder="Search cartoon..."
            style={{
              flex: 1,
              minWidth: 0,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#ffffff",
              fontSize: "0.84rem"
            }}
          />
          <button
            type="submit"
            aria-label="Cari kartun"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "22px",
              height: "22px",
              padding: 0,
              margin: "0 0 0 8px",
              background: "transparent",
              border: "none",
              boxShadow: "none",
              cursor: "pointer",
              color: "rgba(255, 255, 255, 0.85)",
              flexShrink: 0
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>

        {/* Kanan: Navigasi Fitur Utama */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexShrink: 0
          }}
        >
          <Link
            href="/serial"
            style={{
              padding: "8px 16px",
              borderRadius: "9999px",
              fontSize: "0.8rem",
              fontWeight: 600,
              color: "#ffffff",
              textDecoration: "none",
              background: "rgba(255, 255, 255, 0.16)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              whiteSpace: "nowrap"
            }}
          >
            API Serial
          </Link>
          <Link
            href="/film"
            style={{
              padding: "8px 16px",
              borderRadius: "9999px",
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "#ffffff",
              textDecoration: "none",
              background: "linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)",
              whiteSpace: "nowrap"
            }}
          >
            Kelola Katalog
          </Link>
        </div>
      </nav>
    </header>
  );
}