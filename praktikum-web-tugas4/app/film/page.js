// app/film/page.js
"use client";

import { useEffect, useMemo, useState } from "react";
import KartunGambar from "@/components/KartunGambar";

const FORM_KOSONG = {
  judul: "",
  tahun: "",
  kategori: "",
  studio: "",
  rating: "",
  sinopsis: "",
  ikon: "🎬",
  gambar: ""
};

export default function KelolaFilmPage() {
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");
  const [cari, setCari] = useState("");

  // State form tambah film baru
  const [formBaru, setFormBaru] = useState(FORM_KOSONG);
  const [menyimpan, setMenyimpan] = useState(false);

  // State edit film
  const [editId, setEditId] = useState(null);
  const [formEdit, setFormEdit] = useState(FORM_KOSONG);
  const [memperbarui, setMemperbarui] = useState(false);

  async function ambilDaftarFilm() {
    setMemuat(true);
    setPesanError("");
    try {
      const res = await fetch("/api/film", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Gagal mengambil data katalog film.");
      }
      const data = await res.json();
      const list = Array.isArray(data) ? data : data.data || data.film || [];
      setDaftarFilm(list);
    } catch (err) {
      setPesanError(err.message || "Terjadi kesalahan saat memuat data.");
    } finally {
      setMemuat(false);
    }
  }

  useEffect(() => {
    ambilDaftarFilm();
  }, []);

  const filmTersaring = useMemo(() => {
    const q = cari.trim().toLowerCase();
    if (!q) return daftarFilm;
    return daftarFilm.filter((film) => {
      const judul = (film.judul || "").toLowerCase();
      const kategori = (film.kategori || "").toLowerCase();
      const studio = (film.studio || "").toLowerCase();
      const tahun = String(film.tahun || "").toLowerCase();
      return (
        judul.includes(q) ||
        kategori.includes(q) ||
        studio.includes(q) ||
        tahun.includes(q)
      );
    });
  }, [daftarFilm, cari]);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");

    if (!formBaru.judul.trim()) {
      setPesanError("Judul kartun wajib diisi.");
      return;
    }

    setMenyimpan(true);
    try {
      const payload = {
        ...formBaru,
        judul: formBaru.judul.trim(),
        tahun: formBaru.tahun ? Number(formBaru.tahun) : 2019,
        rating: formBaru.rating ? Number(formBaru.rating) : 8.0,
        kategori: formBaru.kategori.trim() || "Animasi",
        studio: formBaru.studio.trim() || "Studio Animasi",
        sinopsis: formBaru.sinopsis.trim() || "Film animasi pilihan di TOON BOX."
      };

      const res = await fetch("/api/film", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || "Gagal menambahkan kartun baru.");
      }

      setFormBaru(FORM_KOSONG);
      setPesanSukses("Kartun baru berhasil ditambahkan.");
      await ambilDaftarFilm();
    } catch (err) {
      setPesanError(err.message || "Gagal menyimpan data.");
    } finally {
      setMenyimpan(false);
    }
  }

  function mulaiEdit(film) {
    setEditId(film.id);
    setPesanError("");
    setPesanSukses("");
    setFormEdit({
      judul: film.judul || "",
      tahun: film.tahun ?? "",
      kategori: film.kategori || "",
      studio: film.studio || "",
      rating: film.rating ?? "",
      sinopsis: film.sinopsis || "",
      ikon: film.ikon || "🎬",
      gambar: film.gambar || ""
    });
  }

  function batalEdit() {
    setEditId(null);
    setFormEdit(FORM_KOSONG);
  }

  async function handleUpdate(e, id) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");
    setMemperbarui(true);

    try {
      const payload = {
        ...formEdit,
        judul: formEdit.judul.trim(),
        tahun: formEdit.tahun ? Number(formEdit.tahun) : 2019,
        rating: formEdit.rating ? Number(formEdit.rating) : 8.0
      };

      const res = await fetch(`/api/film/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || "Gagal memperbarui data kartun.");
      }

      setEditId(null);
      setFormEdit(FORM_KOSONG);
      setPesanSukses("Data kartun berhasil diperbarui.");
      await ambilDaftarFilm();
    } catch (err) {
      setPesanError(err.message || "Gagal memperbarui data.");
    } finally {
      setMemperbarui(false);
    }
  }

  async function handleHapus(id, judul) {
    setPesanError("");
    setPesanSukses("");

    try {
      const res = await fetch(`/api/film/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.message || "Gagal menghapus kartun.");
      }

      if (editId === id) {
        batalEdit();
      }
      setPesanSukses(`"${judul}" berhasil dihapus dari katalog.`);
      await ambilDaftarFilm();
    } catch (err) {
      setPesanError(err.message || "Gagal menghapus data.");
    }
  }

  return (
    <main
      className="film-page-main w-full"
      style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "24px 20px 48px"
      }}
    >
      <div className="cartoon-glass rounded-3xl p-5 sm:p-7 space-y-8 w-full">
        {/* Header Halaman */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Kelola Katalog Film
          </h1>
          <p className="text-sm text-slate-200">
            Halaman ini memakai API milik sendiri (/api/film) untuk menampilkan, menambah, mengubah, dan menghapus film.
          </p>
        </div>

        {/* Notifikasi Error / Sukses */}
        {pesanError ? (
          <div className="rounded-2xl bg-red-500/20 border border-red-400/40 px-4 py-3 text-sm text-red-100">
            {pesanError}
          </div>
        ) : null}

        {pesanSukses ? (
          <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/40 px-4 py-3 text-sm text-emerald-100">
            {pesanSukses}
          </div>
        ) : null}

        {/* Form Tambah Film / Serial Kartun Baru */}
        <section className="rounded-2xl bg-slate-900/65 border border-white/15 p-5 space-y-4">
          <h2 className="text-base sm:text-lg font-extrabold text-yellow-300">
            + Tambah Film / Serial Kartun Baru
          </h2>

          <form onSubmit={handleTambah} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <input
                type="text"
                value={formBaru.judul}
                onChange={(e) => setFormBaru({ ...formBaru, judul: e.target.value })}
                placeholder="Judul Kartun (misal: Upin & Ipin)"
                className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
              />
              <input
                type="number"
                value={formBaru.tahun}
                onChange={(e) => setFormBaru({ ...formBaru, tahun: e.target.value })}
                placeholder="2019"
                className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
              />
              <input
                type="text"
                value={formBaru.kategori}
                onChange={(e) => setFormBaru({ ...formBaru, kategori: e.target.value })}
                placeholder="Animasi / Komedi"
                className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
              />
              <input
                type="text"
                value={formBaru.studio}
                onChange={(e) => setFormBaru({ ...formBaru, studio: e.target.value })}
                placeholder="Studio (misal: DreamWorks / Pixar)"
                className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
              />
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formBaru.rating}
                onChange={(e) => setFormBaru({ ...formBaru, rating: e.target.value })}
                placeholder="8.0"
                className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={formBaru.sinopsis}
                onChange={(e) => setFormBaru({ ...formBaru, sinopsis: e.target.value })}
                placeholder="Sinopsis singkat..."
                className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
              />
              <input
                type="text"
                value={formBaru.gambar}
                onChange={(e) => setFormBaru({ ...formBaru, gambar: e.target.value })}
                placeholder="Path gambar (opsional, misal: /kartun/film.webp)"
                className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={menyimpan}
                className="px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold text-sm transition cursor-pointer disabled:opacity-60"
              >
                {menyimpan ? "Menyimpan..." : "Tambah Kartun (POST)"}
              </button>
            </div>
          </form>
        </section>

        {/* Daftar Koleksi Kartun */}
        <section className="rounded-2xl bg-slate-900/55 border border-white/15 p-5 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-white">
              Daftar Koleksi Kartun ({filmTersaring.length})
            </h2>

            <input
              type="text"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              placeholder="Cari judul, kategori, studio, atau tahun..."
              className="w-full sm:w-80 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder-white/60 focus:outline-none focus:border-sky-400"
            />
          </div>

          {memuat ? (
            <p className="text-sm text-slate-300 py-6 text-center">
              Memuat daftar kartun...
            </p>
          ) : filmTersaring.length === 0 ? (
            <p className="text-sm text-slate-300 py-6 text-center">
              Tidak ada kartun yang cocok dengan pencarian.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filmTersaring.map((film) => {
                const sedangDiedit = editId === film.id;

                return (
                  <div
                    key={film.id}
                    className="rounded-2xl bg-slate-900/85 border border-white/15 p-4 flex flex-col justify-between gap-4 min-w-0"
                  >
                    {sedangDiedit ? (
                      <form
                        onSubmit={(e) => handleUpdate(e, film.id)}
                        className="space-y-2.5"
                      >
                        <input
                          type="text"
                          value={formEdit.judul}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, judul: e.target.value })
                          }
                          placeholder="Judul"
                          className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            value={formEdit.tahun}
                            onChange={(e) =>
                              setFormEdit({ ...formEdit, tahun: e.target.value })
                            }
                            placeholder="Tahun"
                            className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                          />
                          <input
                            type="number"
                            step="0.1"
                            value={formEdit.rating}
                            onChange={(e) =>
                              setFormEdit({ ...formEdit, rating: e.target.value })
                            }
                            placeholder="Rating"
                            className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                          />
                        </div>
                        <input
                          type="text"
                          value={formEdit.kategori}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, kategori: e.target.value })
                          }
                          placeholder="Kategori"
                          className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={formEdit.studio}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, studio: e.target.value })
                          }
                          placeholder="Studio"
                          className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                        />
                        <textarea
                          rows={2}
                          value={formEdit.sinopsis}
                          onChange={(e) =>
                            setFormEdit({ ...formEdit, sinopsis: e.target.value })
                          }
                          placeholder="Sinopsis"
                          className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-xs text-white"
                        />
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="submit"
                            disabled={memperbarui}
                            className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold cursor-pointer"
                          >
                            {memperbarui ? "Menyimpan..." : "Simpan"}
                          </button>
                          <button
                            type="button"
                            onClick={batalEdit}
                            className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="space-y-3">
                          <KartunGambar
                            judul={film.judul}
                            ikon={film.ikon}
                            tahun={film.tahun}
                            rating={film.rating}
                            gradien={film.gradien}
                            gambar={film.gambar}
                            height={150}
                          />

                          <div className="flex items-center justify-between text-xs text-sky-300 font-bold gap-2">
                            <span className="truncate">{film.kategori}</span>
                            <span className="shrink-0">{film.tahun}</span>
                          </div>

                          <h3 className="font-bold text-base text-white leading-snug">
                            {film.judul}
                          </h3>

                          <p className="text-xs text-slate-300 line-clamp-2">
                            {film.sinopsis}
                          </p>
                        </div>

                        <div className="space-y-3 pt-2 border-t border-white/15">
                          <div className="flex items-center justify-between text-xs gap-2">
                            <span className="text-yellow-300 font-bold">
                              ⭐ {film.rating}/10
                            </span>
                            <span className="text-slate-400 truncate">
                              {film.studio}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => mulaiEdit(film)}
                              className="flex-1 py-1.5 px-3 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleHapus(film.id, film.judul)}
                              className="flex-1 py-1.5 px-3 rounded-lg bg-red-500/25 hover:bg-red-500/40 text-red-200 border border-red-400/30 text-xs font-bold transition cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}