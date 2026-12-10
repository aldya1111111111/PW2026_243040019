
import { NextResponse } from "next/server";
import { ambilFilm, tambahFilm } from "@/lib/dataFilm";
import { validasiFilm } from "@/lib/validasi";

// GET: mengambil semua film
export async function GET() {
  return NextResponse.json({
    success: true,
    data: ambilFilm()
  }, { status: 200 });
}

// POST: menambahkan film
export async function POST(request) {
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

    const film = tambahFilm({
      judul: body.judul.trim(),
      kategori: body.kategori,
      tahun: Number(body.tahun),
      deskripsi: body.deskripsi.trim(),
      gambar: body.gambar || ""
    });

    return NextResponse.json({
      success: true,
      message: "Film berhasil ditambahkan",
      data: film
    }, { status: 201 });

  } catch {
    return NextResponse.json({
      success: false,
      message: "Format JSON tidak valid"
    }, { status: 400 });
  }
}
