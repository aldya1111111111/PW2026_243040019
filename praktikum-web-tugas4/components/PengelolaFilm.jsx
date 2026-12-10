// components/PengelolaFilm.jsx
"use client";

import { useState, useEffect } from "react";
import KartunGambar from "@/components/KartunGambar";

export default function PengelolaFilm() {
  const [films, setFilms] = useState([]);
  const [cari, setCari] = useState("");
  const [form, setForm] = useState({
    judul: "",
    tahun: "2019",
    kategori: "Animasi / Komedi",
    studio: "",
    rating: "8.0",
    sinopsis: ""
  });
  const [editId, setEditId] = useState(null);
  const [pesan, setPesan] = useState("");

  async function ambilData() {
    const res = await fetch("/api/film");
    const json = await res.json();
    setFilms(json.data || []);
  }

  useEffect(() => {
    ambilData();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setPesan("");

    const url = editId ? `/api/film/${editId}` : "/api/film";
    const method = editId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const hasil = await res.json();
    if (!res.ok) {
      setPesan(`Error (${res.status}): ${hasil.message}`);
      return;
    }

    setPesan(editId ? "Film kartun berhasil diperbarui!" : "Film kartun baru berhasil ditambahkan!");
    setForm({ judul: "", tahun: "2019", kategori: "Animasi / Komedi", studio: "", rating: "8.0", sinopsis: "" });
    setEditId(null);
    ambilData();
  }

  function mulaiEdit(film) {
    setEditId(film.id);
    setForm({
      judul: film.judul,
      tahun: String(film.tahun),
      kategori: film.kategori,
      studio: film.studio || "",
      rating: String(film.rating),
      sinopsis: film.sinopsis || ""
    });
  }

  async function handleHapus(id) {
    const res = await fetch(`/api/film/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPesan("Film kartun berhasil dihapus.");
      ambilData();
    }
  }

  const filmTersaring = films.filter((f) =>
    f.judul.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Form Tambah / Edit */}
      <form
        onSubmit={handleSubmit}
        className="cartoon-glass rounded-3xl p-6 space-y-4 border-2 border-yellow-300/40"
      >
        <h2 className="text-xl font-extrabold text-yellow-300">
          {editId ? `✏️ Edit Kartun #${editId}` : "➕ Tambah Film / Serial Kartun Baru"}
        </h2>

        {pesan && (
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400 text-sm font-semibold">
            {pesan}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Judul Kartun (misal: Upin & Ipin)"
            value={form.judul}
            onChange={(e) => setForm({ ...form, judul: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-300"
            required
          />
          <input
            type="number"
            placeholder="Tahun Rilis (misal: 2019)"
            value={form.tahun}
            onChange={(e) => setForm({ ...form, tahun: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white"
            required
          />
          <input
            type="text"
            placeholder="Kategori (misal: Animasi / Komedi)"
            value={form.kategori}
            onChange={(e) => setForm({ ...form, kategori: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white"
            required
          />
          <input
            type="text"
            placeholder="Studio (misal: DreamWorks / Pixar)"
            value={form.studio}
            onChange={(e) => setForm({ ...form, studio: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white"
          />
          <input
            type="number"
            step="0.1"
            max="10"
            min="1"
            placeholder="Rating (1 - 10)"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white"
          />
          <input
            type="text"
            placeholder="Sinopsis singkat..."
            value={form.sinopsis}
            onChange={(e) => setForm({ ...form, sinopsis: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full font-bold bg-yellow-400 hover:bg-yellow-300 text-slate-900 shadow transition cursor-pointer"
          >
            {editId ? "Simpan Perubahan (PATCH)" : "Tambah Kartun (POST)"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm({ judul: "", tahun: "2019", kategori: "Animasi / Komedi", studio: "", rating: "8.0", sinopsis: "" });
              }}
              className="px-5 py-2.5 rounded-full font-bold bg-white/15 hover:bg-white/25 transition cursor-pointer"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {/* Kolom Pencarian & Daftar Kartun */}
      <div className="cartoon-glass rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold">
            🎞️ Daftar Koleksi Kartun ({filmTersaring.length})
          </h2>
          <input
            type="text"
            placeholder="🔍 Cari SpongeBob, Doraemon, Larva..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="px-4 py-2 rounded-full bg-white/15 border border-white/25 text-sm text-white placeholder-slate-300 w-full sm:w-72"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filmTersaring.map((film) => (
            <div
              key={film.id}
              className={`cartoon-card rounded-2xl p-5 bg-gradient-to-br ${
                film.warnaKartu || "from-blue-600 to-indigo-700"
              } border border-white/30 flex flex-col justify-between`}
            >
              <div>
                <KartunGambar
                  judul={film.judul}
                  ikon={film.ikon || "🎬"}
                  tahun={film.tahun}
                  rating={film.rating}
                  gradien={film.gradien}
                  gambar={film.gambar}
                  height={150}
                />

                <h3 className="font-extrabold text-lg mt-2">{film.judul}</h3>
                <p className="text-xs font-semibold text-white/85">{film.kategori} — {film.studio}</p>
                <p className="text-xs text-white/90 mt-2 line-clamp-2">{film.sinopsis}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/25 flex gap-2">
                <button
                  onClick={() => mulaiEdit(film)}
                  className="flex-1 py-1.5 rounded-full text-xs font-bold bg-white text-slate-900 hover:bg-yellow-200 transition cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleHapus(film.id)}
                  className="flex-1 py-1.5 rounded-full text-xs font-bold bg-red-600/90 hover:bg-red-500 text-white transition cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}