// lib/dataFilm.js
const pathKartun = (namaFile) => `/kartun/${encodeURIComponent(namaFile)}`;

export const dataFilmAwal = [
  {
    id: 1,
    judul: "A Shaun the Sheep Movie: Farmageddon",
    tahun: 2019,
    kategori: "Animasi / Komedi",
    studio: "Aardman Animations",
    rating: 7.7,
    sinopsis:
      "Seekor makhluk luar angkasa yang menggemaskan mendarat di dekat peternakan Mossy Bottom dan berteman dengan Shaun.",
    warnaKartu: "from-emerald-500",
    gradien: ["#10b981", "#0d9488"],
    ikon: "🐑",
    gambar: pathKartun("A Shaun the Sheep Movie Farmageddon.webp")
  },
  {
    id: 2,
    judul: "Cars 3",
    tahun: 2017,
    kategori: "Animasi / Balap",
    studio: "Pixar Animation Studios",
    rating: 7.8,
    sinopsis:
      "Lightning McQueen berjuang kembali ke lintasan balap modern bersama pelatih barunya, Cruz Ramirez.",
    warnaKartu: "from-red-500",
    gradien: ["#ef4444", "#f97316"],
    ikon: "🏎️",
    gambar: pathKartun("Cars 3.webp")
  },
  {
    id: 3,
    judul: "Dora and the Lost City of Gold",
    tahun: 2019,
    kategori: "Petualangan / Keluarga",
    studio: "Paramount Players",
    rating: 7.2,
    sinopsis:
      "Dora bersama teman-temannya berpetualang menyelamatkan orang tuanya dan mengungkap misteri kota emas yang hilang.",
    warnaKartu: "from-pink-500",
    gradien: ["#ec4899", "#f43f5e"],
    ikon: "🎒",
    gambar: pathKartun("Dora and the Lost City of Gold.webp")
  },
  {
    id: 4,
    judul: "Doraemon: Nobita's Chronicle of the Moon Exploration",
    tahun: 2019,
    kategori: "Animasi / Sci-Fi",
    studio: "Shin-Ei Animation",
    rating: 8.2,
    sinopsis:
      "Doraemon dan Nobita menggunakan lencana klub penjelajah untuk membangun kerajaan kelinci di sisi gelap bulan.",
    warnaKartu: "from-sky-400",
    gradien: ["#0ea5e9", "#2563eb"],
    ikon: "🐱",
    gambar: pathKartun("Doraemon Nobita's Chronicle of the Moon Exploration.webp")
  },
  {
    id: 5,
    judul: "Turbo",
    tahun: 2013,
    kategori: "Animasi / Komedi",
    studio: "DreamWorks Animation",
    rating: 7.4,
    sinopsis:
      "Seekor siput kebun biasa mendapat kecepatan super dan bermimpi menjuarai balapan mobil paling bergengsi.",
    warnaKartu: "from-blue-600",
    gradien: ["#2563eb", "#4f46e5"],
    ikon: "🐌",
    gambar: pathKartun("DreamWorks Turbo.jpg")
  },
  {
    id: 6,
    judul: "Frozen II",
    tahun: 2019,
    kategori: "Animasi / Fantasi",
    studio: "Walt Disney Animation Studios",
    rating: 7.9,
    sinopsis:
      "Elsa, Anna, Kristoff, Olaf, dan Sven melakukan perjalanan jauh ke utara untuk mengetahui asal-usul kekuatan sihir Elsa.",
    warnaKartu: "from-cyan-400",
    gradien: ["#06b6d4", "#3b82f6"],
    ikon: "❄️",
    gambar: pathKartun("Frozen II.webp")
  },
  {
    id: 7,
    judul: "How to Train Your Dragon: The Hidden World",
    tahun: 2019,
    kategori: "Animasi / Petualangan",
    studio: "DreamWorks Animation",
    rating: 8.5,
    sinopsis:
      "Hiccup dan Toothless menemukan dunia tersembunyi para naga sebelum ancaman pemburu naga memisahkan mereka.",
    warnaKartu: "from-indigo-500",
    gradien: ["#4f46e5", "#9333ea"],
    ikon: "🐉",
    gambar: pathKartun("How to Train Your Dragon The Hidden World.webp")
  },
  {
    id: 8,
    judul: "Larva Island",
    tahun: 2018,
    kategori: "Animasi / Komedi",
    studio: "TUBA n",
    rating: 7.5,
    sinopsis:
      "Red dan Yellow terdampar di pulau tropis dan menghadapi berbagai kekonyolan lucu bersama penghuni pulau.",
    warnaKartu: "from-amber-500",
    gradien: ["#f59e0b", "#ef4444"],
    ikon: "🐛",
    gambar: pathKartun("Larva Island.webp")
  },
  {
    id: 9,
    judul: "Mr. Bean: The Animated Series",
    tahun: 2002,
    kategori: "Animasi / Komedi",
    studio: "Tiger Aspect Productions",
    rating: 8.0,
    sinopsis:
      "Keseharian kocak Mr. Bean bersama boneka beruang kesayangannya, Teddy, yang selalu berujung kejadian tak terduga.",
    warnaKartu: "from-yellow-500",
    gradien: ["#eab308", "#f97316"],
    ikon: "🧸",
    gambar: pathKartun("Mr. Bean The Animated Series.webp")
  },
  {
    id: 10,
    judul: "Rabbids Invasion",
    tahun: 2013,
    kategori: "Animasi / Komedi",
    studio: "Ubisoft Motion Pictures",
    rating: 7.3,
    sinopsis:
      "Kelinci-kelinci absurd penuh tingkah konyol menyelidiki kebiasaan manusia di Bumi dengan cara yang serba nyeleneh.",
    warnaKartu: "from-violet-500",
    gradien: ["#8b5cf6", "#ec4899"],
    ikon: "🐇",
    gambar: pathKartun("Rabbids Invasion.webp")
  },
  {
    id: 11,
    judul: "SpongeBob SquarePants",
    tahun: 1999,
    kategori: "Animasi / Komedi",
    studio: "Nickelodeon Animation Studio",
    rating: 8.4,
    sinopsis:
      "Petualangan penuh tawa SpongeBob, Patrick, dan Squidward di dasar laut Bikini Bottom.",
    warnaKartu: "from-yellow-400",
    gradien: ["#facc15", "#eab308"],
    ikon: "🧽",
    gambar: pathKartun("SpongeBob SquarePants.jpg")
  },
  {
    id: 12,
    judul: "Thomas & Friends",
    tahun: 1984,
    kategori: "Animasi / Keluarga",
    studio: "HiT Entertainment",
    rating: 7.1,
    sinopsis:
      "Lokomotif biru bernama Thomas dan teman-teman keretanya menjalankan tugas sehari-hari di Pulau Sodor.",
    warnaKartu: "from-sky-500",
    gradien: ["#0284c7", "#38bdf8"],
    ikon: "🚂",
    gambar: pathKartun("Thomas & Friends Big World! Big Adventures!.jpg") // ganti .webp jika file aslinya .png atau .jpg
  },
  {
    id: 13,
    judul: "Toy Story 3",
    tahun: 2010,
    kategori: "Animasi / Petualangan",
    studio: "Pixar Animation Studios",
    rating: 8.6,
    sinopsis:
      "Woody, Buzz, dan para mainan lainnya harus beradaptasi di tempat penitipan anak Sunnyside saat Andy bersiap kuliah.",
    warnaKartu: "from-orange-500",
    gradien: ["#f97316", "#eab308"],
    ikon: "🤠",
    gambar: pathKartun("Toy Story 3.webp")
  }
];

let daftarFilm = [...dataFilmAwal];

export function getAllFilm() {
  return daftarFilm;
}

export function getFilmById(id) {
  return daftarFilm.find((film) => Number(film.id) === Number(id)) || null;
}

export function tambahFilm(filmBaru) {
  const nextId =
    daftarFilm.length > 0
      ? Math.max(...daftarFilm.map((f) => Number(f.id) || 0)) + 1
      : 1;

  const item = {
    id: nextId,
    judul: filmBaru.judul || "Judul Baru",
    tahun: Number(filmBaru.tahun) || 2024,
    kategori: filmBaru.kategori || "Animasi",
    studio: filmBaru.studio || "Studio Independen",
    rating: Number(filmBaru.rating) || 8.0,
    sinopsis: filmBaru.sinopsis || "",
    warnaKartu: filmBaru.warnaKartu || "from-indigo-500",
    gradien: Array.isArray(filmBaru.gradien)
      ? filmBaru.gradien
      : ["#4f46e5", "#9333ea"],
    ikon: filmBaru.ikon || "🎬",
    gambar: filmBaru.gambar || ""
  };

  daftarFilm = [item, ...daftarFilm];
  return item;
}

export function updateFilm(id, dataUpdate) {
  const index = daftarFilm.findIndex((film) => Number(film.id) === Number(id));
  if (index === -1) return null;

  daftarFilm[index] = {
    ...daftarFilm[index],
    ...dataUpdate,
    id: daftarFilm[index].id
  };

  return daftarFilm[index];
}

export function hapusFilm(id) {
  const panjangAwal = daftarFilm.length;
  daftarFilm = daftarFilm.filter((film) => Number(film.id) !== Number(id));
  return daftarFilm.length < panjangAwal;
}
export function ambilFilm() {
  return daftarFilm;
}

export function ambilFilmById(id) {
  return getFilmById(id);
}

export function editFilm(id, dataUpdate) {
  return updateFilm(id, dataUpdate);
}
export function ubahFilm(id, dataUpdate) {
  return updateFilm(id, dataUpdate);
}