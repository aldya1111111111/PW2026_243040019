// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="kartu-toon p-10 text-center">
      <p className="text-6xl">🙈</p>
      <h1 className="mt-3 text-3xl font-bold">404 — Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-[#5b5680]">
        Sepertinya alamat yang kamu buka tidak ada di katalog.
      </p>
      <Link href="/" className="btn-toon btn-ungu mt-6">
        Kembali ke Beranda
      </Link>
    </div>
  );
}