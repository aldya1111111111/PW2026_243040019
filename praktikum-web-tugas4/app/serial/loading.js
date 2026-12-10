export default function LoadingSerial() {
  return (
    <main className="max-w-7xl px-4 py-8">
      <div className="cartoon-glass rounded-3xl p-8 text-center space-y-3">
        <div className="text-4xl">⏳🎬</div>
        <h2 className="text-xl font-extrabold text-yellow-300">
          Memuat Data Serial Kartun dari API Publik...
        </h2>
        <p className="text-sm text-slate-300">Sebentar ya, sedang mengambil data.</p>
      </div>
    </main>
  );
}