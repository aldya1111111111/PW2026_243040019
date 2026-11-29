
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>Pasukan Tidak Ditemukan!</h2>
      <p>Data pasukan yang kamu cari tidak tersedia.</p>

      <Link href="/pasukan" className="btn">
        Kembali ke Katalog
      </Link>
    </main>
  );
}
