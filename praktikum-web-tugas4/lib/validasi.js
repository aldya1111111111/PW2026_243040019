
export function validasiFilm(data) {
  const kesalahan = {};

  if (!data.judul || typeof data.judul !== "string" || !data.judul.trim()) {
    kesalahan.judul = "Judul film wajib diisi";
  }

  if (!["Film", "Serial"].includes(data.kategori)) {
    kesalahan.kategori = "Kategori harus Film atau Serial";
  }

  if (
    !Number.isInteger(Number(data.tahun)) ||
    Number(data.tahun) < 1900 ||
    Number(data.tahun) > 2100
  ) {
    kesalahan.tahun = "Tahun tidak valid";
  }

  if (!data.deskripsi || typeof data.deskripsi !== "string" || !data.deskripsi.trim()) {
    kesalahan.deskripsi = "Deskripsi wajib diisi";
  }

  if (data.gambar !== undefined && typeof data.gambar !== "string") {
    kesalahan.gambar = "Gambar harus berupa URL teks";
  }

  return {
    valid: Object.keys(kesalahan).length === 0,
    kesalahan
  };
}
