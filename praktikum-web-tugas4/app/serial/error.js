"use client";

export default function ErrorSerial({ error, reset }) {
  return (
    <main className="max-w-7xl px-4 py-8">
      <div className="cartoon-glass rounded-3xl p-8 text-center space-y-4">
        <div className="text-4xl">😵‍💫</div>
        <h2 className="text-xl font-extrabold text-yellow-300">
          Terjadi Kesalahan Saat Memuat Serial
        </h2>
        <p className="text-sm text-slate-300">{error.message}</p>
        <button onClick={() => reset()} className="bg-yellow-400">
          Coba Muat Ulang
        </button>
      </div>
    </main>
  );
}