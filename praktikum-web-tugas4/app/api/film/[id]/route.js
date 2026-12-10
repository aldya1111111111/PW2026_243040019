
import { NextResponse } from "next/server";
import { ambilFilm, ubahFilm, hapusFilm } from "@/lib/dataFilm";
import { validasiFilm } from "@/lib/validasi";

// GET: mencari film berdasarkan ID
export async function GET(request, { params }) {
  const { id } = await params;
  const film = ambilFilm().find(f => f.id === Number(id));

  if (!film) {
    return NextResponse.json({
      success: false,
      message: "Film tidak ditemukan"
    }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    data: film
  }, { status: 200 });
}

// PATCH: mengubah film
export async function PATCH(request, { params }) {
  const { id } = await params;
  const nomorId = Number(id);

  if (!Number.isInteger(nomorId) || nomorId <= 0) {
    return NextResponse.json({
      success: false,
      message: "ID tidak valid"
    }, { status: 400 });
  }

  if (!ambilFilm().some(f => f.id === nomorId)) {
    return NextResponse.json({
      success: false,
      message: "Film tidak ditemukan"
    }, { status: 404 });
  }

  try {
    const body = await request.json();
    const hasil = validasiFilm(body);

    if (!hasil.valid) {
      return NextResponse.json({
        success: false,
        message: "Validasi gagal",
        errors: hasil.kesalahan
      }, { status: 400 });
    }

    const film = ubahFilm(nomorId, {
      judul: body.judul.trim(),
      kategori: body.kategori,
      tahun: Number(body.tahun),
      deskripsi: body.deskripsi.trim(),
      gambar: body.gambar || ""
    });

    return NextResponse.json({
      success: true,
      message: "Film berhasil diubah",
      data: film
    }, { status: 200 });

  } catch {
    return NextResponse.json({
      success: false,
      message: "Format JSON tidak valid"
    }, { status: 400 });
  }
}

// DELETE: menghapus film
export async function DELETE(request, { params }) {
  const { id } = await params;
  const nomorId = Number(id);

  if (!Number.isInteger(nomorId) || nomorId <= 0) {
    return NextResponse.json({
      success: false,
      message: "ID tidak valid"
    }, { status: 400 });
  }

  const berhasil = hapusFilm(nomorId);

  if (!berhasil) {
    return NextResponse.json({
      success: false,
      message: "Film tidak ditemukan"
    }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    message: "Film berhasil dihapus"
  }, { status: 200 });
}
