
"use client";

import { useState } from "react";
import Link from "next/link";
import { senjata } from "../../data/senjata";

export default function Pasukan() {
  const [cari, setCari] = useState("");

  const hasil = senjata.filter((item) =>
    item.nama.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    <section>
      <input
        className="search"
        type="text"
        placeholder="Cari nama pasukan..."
        value={cari}
        onChange={(e) => setCari(e.target.value)}
      />

      <div className="grid">
        {hasil.length > 0 ? (
          hasil.map((item) => (
            <div className="card" key={item.id}>
              <div className="card-icon">{item.ikon}</div>

              <h3>{item.nama}</h3>
              <p>{item.kategori}</p>
              <span className="tag">{item.level}</span>

              <Link href={`/pasukan/${item.id}`}>
                Lihat Detail →
              </Link>
            </div>
          ))
        ) : (
          <p>Pasukan tidak ditemukan.</p>
        )}
      </div>
    </section>
  );
}
