// app/page.js
import Link from "next/link";
import { getAllFilm } from "@/lib/dataFilm";
import KartunGambar from "@/components/KartunGambar";

export default function HomePage() {
  const daftarFilm = getAllFilm();

  // Cari Toy Story 3 untuk dijadikan featured hero banner
  const featured =
    daftarFilm.find((film) =>
      (film.judul || "").toLowerCase().includes("toy story 3")
    ) ||
    daftarFilm.find((film) =>
      (film.judul || "").toLowerCase().includes("toy story")
    ) ||
    daftarFilm[0];

  const trending = daftarFilm.slice(0, 4);

  return (
    <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px 16px 48px" }}>
      <div className="cartoon-glass rounded-3xl p-5 sm:p-7 space-y-10">
       {/* HERO BANNER BACKDROP TOY STORY 3 */}
        <section
          className="relative overflow-hidden rounded-3xl border border-white/20 flex items-end"
          style={{
            minHeight: "460px",
            backgroundImage: featured?.gambar
              ? `linear-gradient(90deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.48) 55%, rgba(15,23,42,0.15) 100%), url("${featured.gambar}")`
              : `linear-gradient(135deg, ${featured?.gradien?.[0] || "#1e3a8a"}, ${featured?.gradien?.[1] || "#7e22ce"})`,
            backgroundSize: "cover",
            backgroundPosition: "50% 55%"
          }}
        >
          <div
            style={{ maxWidth: "620px", padding: "2rem" }}
            className="space-y-3 relative z-10"
          >
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/15 backdrop-blur-sm">
                {featured.kategori}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-400 text-slate-900">
                Top Pick {featured.tahun}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white drop-shadow">
              {featured.judul.toUpperCase()}
            </h1>

            <p
              style={{ color: "#e2e8f0", fontSize: "0.95rem" }}
              className="line-clamp-3"
            >
              {featured.sinopsis}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/film"
                className="px-6 py-3 rounded-full font-bold bg-blue-500 hover:bg-blue-400 text-white transition"
              >
                ▶ Kelola Katalog
              </Link>
              <Link
                href="/serial"
                className="px-6 py-3 rounded-full font-bold bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition"
              >
                🌐 Jelajahi API Serial
              </Link>
            </div>
          </div>

          <span
            className="hidden sm:inline-block text-xs font-extrabold tracking-widest uppercase text-white/80 z-10"
            style={{ position: "absolute", bottom: "1.5rem", right: "2rem" }}
          >
            TRENDING CARTOONS
          </span>
        </section>

        {/* TRENDING CARTOONS */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-yellow-300">
              🔥 TRENDING CARTOONS (2010–2019an)
            </h2>
            <Link href="/film" className="text-sm text-sky-300 font-bold">
              Lihat & Edit Semua →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trending.map((film) => (
              <div
                key={film.id}
                className="cartoon-card bg-slate-900/70 min-w-0"
              >
                <KartunGambar
                  judul={film.judul}
                  ikon={film.ikon}
                  tahun={film.tahun}
                  rating={film.rating}
                  gradien={film.gradien}
                  gambar={film.gambar}
                  height={145}
                />

                <div>
                  <span className="text-xs font-bold" style={{ opacity: 0.85 }}>
                    {film.tahun} • {film.studio}
                  </span>
                  <h3 className="font-bold text-lg" style={{ marginTop: "0.25rem" }}>
                    {film.judul}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RECOMMENDED FOR YOU (SEMUA KATALOG) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold">
              Recommended For You ({daftarFilm.length} Kartun)
            </h2>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-blue-500">All</span>
              <span className="px-3 py-1 rounded-full bg-white/10">Comedy</span>
              <span className="px-3 py-1 rounded-full bg-white/10">Adventure</span>
              <span className="px-3 py-1 rounded-full bg-white/10">2019 Hits</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {daftarFilm.map((film) => (
              <div
                key={film.id}
                className="cartoon-card bg-slate-900/70 min-w-0"
              >
                <div>
                  <KartunGambar
                    judul={film.judul}
                    ikon={film.ikon}
                    tahun={film.tahun}
                    rating={film.rating}
                    gradien={film.gradien}
                    gambar={film.gambar}
                    height={145}
                  />

                  <div className="flex items-center justify-between text-xs text-sky-300 font-bold">
                    <span>{film.kategori}</span>
                    <span>{film.tahun}</span>
                  </div>
                  <h3 className="font-bold text-lg" style={{ marginTop: "0.25rem" }}>
                    {film.judul}
                  </h3>
                  <p className="text-xs text-slate-300" style={{ marginTop: "0.35rem" }}>
                    {film.sinopsis}
                  </p>
                </div>

                <div
                  className="flex items-center justify-between text-xs"
                  style={{
                    marginTop: "0.75rem",
                    paddingTop: "0.5rem",
                    borderTop: "1px solid rgba(255,255,255,0.15)"
                  }}
                >
                  <span className="text-yellow-300 font-bold">⭐ {film.rating}/10</span>
                  <span className="text-slate-400">{film.studio}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}