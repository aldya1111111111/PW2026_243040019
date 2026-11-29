
import Link from "next/link";

export default function Panduan() {
  return (
    <main className="container">
      <span className="label">GAME GUIDE</span>
      <h1>Panduan Bermain Clash of Clans</h1>

      <p className="intro">
        Pelajari dasar-dasar bermain Clash of Clans
        untuk membangun desa dan memenangkan pertempuran.
      </p>

      <div className="guide-grid">
        <div className="card">
          <h2>🏰 1. Bangun Desa</h2>
          <p>
            Tingkatkan Town Hall, bangunan pertahanan,
            dan tempat penyimpanan sumber daya.
          </p>
        </div>

        <div className="card">
          <h2>⚔️ 2. Latih Pasukan</h2>
          <p>
            Latih berbagai jenis pasukan untuk
            mempersiapkan serangan.
          </p>
        </div>

        <div className="card">
          <h2>🛡️ 3. Pertahankan Desa</h2>
          <p>
            Atur posisi pertahanan agar desa
            tidak mudah diserang musuh.
          </p>
        </div>

        <div className="card">
          <h2>🏆 4. Menangkan Pertempuran</h2>
          <p>
            Gunakan strategi serangan yang tepat
            untuk mendapatkan kemenangan.
          </p>
        </div>
      </div>

      <Link href="/pasukan" className="btn">
        Lihat Daftar Pasukan
      </Link>
    </main>
  );
}
