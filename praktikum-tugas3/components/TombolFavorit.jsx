
"use client";

import { useState } from "react";

export default function TombolFavorit({ nama }) {
  const [favorit, setFavorit] = useState(false);

  return (
    <button
      className="btn-favorit"
      onClick={() => setFavorit(!favorit)}
    >
      {favorit ? "❤️ Favorit" : "🤍 Tambah Favorit"}
    </button>
  );
}
