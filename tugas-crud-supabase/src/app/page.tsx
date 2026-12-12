import {
  createFilm,
  deleteFilm,
  getFilms,
  toggleSudahDitonton,
  updateFilm,
} from "./actions";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const films = await getFilms(q);

  return (
    <main className="mx-auto max-w-4xl p-6 space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Katalog Film</h1>
        <p className="text-sm text-gray-500">
          Kelola daftar film menggunakan Next.js Server Actions, Prisma, dan Supabase.
        </p>
      </header>

      {/* Form Tambah Film (CREATE) */}
      <section className="rounded-lg border p-4 space-y-4">
        <h2 className="font-semibold text-lg">Tambah Film Baru</h2>
        <form action={createFilm} className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            name="judul"
            placeholder="Judul film"
            required
            className="rounded border px-3 py-2 text-sm"
          />
          <input
            type="number"
            name="tahunRilis"
            placeholder="Tahun rilis (mis. 2024)"
            min={1888}
            max={2100}
            required
            className="rounded border px-3 py-2 text-sm"
          />
          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="sudahDitonton" />
              Sudah ditonton
            </label>
            <button
              type="submit"
              className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Simpan
            </button>
          </div>
        </form>
      </section>

      {/* Form Pencarian (SEARCH / READ) */}
      <section className="rounded-lg border p-4">
        <form method="GET" className="flex gap-2">
          <input
            type="text"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Cari judul film..."
            className="flex-1 rounded border px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-900"
          >
            Cari
          </button>
          {q && (
            <a
              href="/"
              className="rounded border px-4 py-2 text-sm hover:bg-gray-100"
            >
              Reset
            </a>
          )}
        </form>
      </section>

      {/* Daftar Film (READ, UPDATE, DELETE) */}
      <section className="space-y-3">
        <h2 className="font-semibold text-lg">
          Daftar Film ({films.length})
        </h2>

        {films.length === 0 ? (
          <p className="rounded-lg border p-6 text-center text-sm text-gray-500">
            Belum ada data film yang cocok.
          </p>
        ) : (
          <div className="space-y-3">
            {films.map((film) => (
              <div
                key={film.id}
                className="rounded-lg border p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-base">
                      {film.judul}{" "}
                      <span className="text-sm font-normal text-gray-500">
                        ({film.tahunRilis})
                      </span>
                    </h3>
                    <p className="text-xs text-gray-500">
                      Status:{" "}
                      <span className="font-medium">
                        {film.sudahDitonton ? "Sudah Ditonton" : "Belum Ditonton"}
                      </span>{" "}
                      • Ditambahkan:{" "}
                      {new Date(film.tanggalMasuk).toLocaleDateString("id-ID")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <form
                      action={toggleSudahDitonton.bind(
                        null,
                        film.id,
                        film.sudahDitonton
                      )}
                    >
                      <button
                        type="submit"
                        className="rounded border px-3 py-1.5 text-xs font-medium hover:bg-gray-100"
                      >
                        Tandai {film.sudahDitonton ? "Belum" : "Sudah"} Ditonton
                      </button>
                    </form>

                    <form action={deleteFilm.bind(null, film.id)}>
                      <button
                        type="submit"
                        className="rounded bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                      >
                        Hapus
                      </button>
                    </form>
                  </div>
                </div>

                {/* Edit detail film (UPDATE) */}
                <details className="text-xs">
                  <summary className="cursor-pointer text-blue-600 hover:underline">
                    Edit detail film
                  </summary>
                  <form
                    action={updateFilm}
                    className="mt-2 grid gap-2 sm:grid-cols-4 items-center"
                  >
                    <input type="hidden" name="id" value={film.id} />
                    <input
                      type="text"
                      name="judul"
                      defaultValue={film.judul}
                      required
                      className="rounded border px-2 py-1.5"
                    />
                    <input
                      type="number"
                      name="tahunRilis"
                      defaultValue={film.tahunRilis}
                      min={1888}
                      max={2100}
                      required
                      className="rounded border px-2 py-1.5"
                    />
                    <label className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        name="sudahDitonton"
                        defaultChecked={film.sudahDitonton}
                      />
                      Sudah ditonton
                    </label>
                    <button
                      type="submit"
                      className="rounded bg-emerald-600 px-3 py-1.5 font-medium text-white hover:bg-emerald-700"
                    >
                      Update
                    </button>
                  </form>
                </details>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}