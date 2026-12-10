// app/serial/page.js
import Link from "next/link";

async function ambilSerialPublik() {
  // Mengambil data serial/show dari API publik gratis (TVMaze)
  const res = await fetch("https://api.tvmaze.com/shows?page=0", {
    cache: "no-store"
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data serial dari API publik.");
  }

  const semuaShow = await res.json();

  // Filter show bertema animasi / anak-anak atau ambil 12 data pertama
  const animasi = semuaShow.filter(
    (item) =>
      Array.isArray(item.genres) &&
      (item.genres.includes("Animation") || item.genres.includes("Children"))
  );

  return (animasi.length > 0 ? animasi : semuaShow).slice(0, 12);
}

const warnaKartun = [
  "from-indigo-500",
  "from-sky-400",
  "from-orange-400",
  "from-yellow-400",
  "from-red-500",
  "from-emerald-400",
  "from-blue-500",
  "from-pink-500",
  "from-lime-400",
  "from-violet-500",
  "from-amber-400",
  "from-cyan-400"
];

export default async function SerialPage() {
  const daftarSerial = await ambilSerialPublik();

  return (
    <main className="max-w-7xl px-4 py-8">
      <div className="cartoon-glass rounded-3xl p-6 space-y-8">
        {/* Header Halaman Serial API */}
        <section className="relative">
          <div style={{ maxWidth: "650px" }} className="space-y-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-900">
              🌐 Server Component • API Publik Gratis
            </span>

            <h1>KATALOG SERIAL ANIMASI (API PUBLIK)</h1>

            <p style={{ color: "#f1f5f9", fontSize: "0.95rem" }}>
              Data diambil secara langsung di server menggunakan{" "}
              <strong>Server Component</strong> dari API publik (TVMaze), lengkap
              dengan dukungan <code>loading.js</code> dan{" "}
              <code>error.js</code>.
            </p>

            <div className="flex flex-wrap gap-3" style={{ paddingTop: "0.5rem" }}>
              <Link href="/" className="px-6 py-3 rounded-full font-bold bg-blue-500">
                ← Kembali ke Beranda
              </Link>
              <Link href="/film" className="px-6 py-3 rounded-full font-bold bg-white/15">
                Kelola Kartun (CRUD)
              </Link>
            </div>
          </div>

          <div className="text-[130px]">📺✨</div>
        </section>

        {/* Grid Kartu Serial dari API */}
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-yellow-300">
            🎬 Daftar Serial ({daftarSerial.length} Item)
          </h2>

          <div className="grid">
            {daftarSerial.map((show, idx) => {
              const warna = warnaKartun[idx % warnaKartun.length];
              const ringkasanBersih = show.summary
                ? show.summary.replace(/<[^>]+>/g, "")
                : "Serial pilihan dari API publik.";

              return (
                <div key={show.id} className="cartoon-card bg-slate-900/70">
                  <div>
                    <div
                      className={`rounded-xl flex items-center justify-center text-5xl ${warna}`}
                      style={{ height: "90px", marginBottom: "0.75rem" }}
                    >
                      🎞️
                    </div>

                    <div className="flex items-center justify-between text-xs text-sky-300 font-bold">
                      <span>
                        {show.genres && show.genres.length > 0
                          ? show.genres.slice(0, 2).join(" / ")
                          : "Animation"}
                      </span>
                      <span>{show.premiered ? show.premiered.slice(0, 4) : "TV"}</span>
                    </div>

                    <h3 className="font-bold text-lg" style={{ marginTop: "0.25rem" }}>
                      {show.name}
                    </h3>

                    <p
                      className="text-xs text-slate-300"
                      style={{
                        marginTop: "0.35rem",
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden"
                      }}
                    >
                      {ringkasanBersih}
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
                    <span className="text-yellow-300 font-bold">
                      ⭐ {show.rating?.average ?? "N/A"}
                    </span>
                    <span className="text-slate-400">
                      {show.network?.name || show.webChannel?.name || "Public API"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}