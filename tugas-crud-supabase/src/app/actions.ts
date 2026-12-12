"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// READ + SEARCH menggunakan contains
export async function getFilms(keyword?: string) {
  const query = keyword?.trim();

  return prisma.film.findMany({
    where: query
      ? {
          judul: {
            contains: query,
            mode: "insensitive",
          },
        }
      : undefined,
    orderBy: {
      tanggalMasuk: "desc",
    },
  });
}

// CREATE
export async function createFilm(formData: FormData) {
  const judul = String(formData.get("judul") ?? "").trim();
  const tahunRilis = Number(formData.get("tahunRilis"));
  const sudahDitonton = formData.get("sudahDitonton") === "on";

  if (!judul || Number.isNaN(tahunRilis)) {
    return;
  }

  await prisma.film.create({
    data: {
      judul,
      tahunRilis,
      sudahDitonton,
    },
  });

  revalidatePath("/");
}

// UPDATE (toggle status sudahDitonton atau ubah judul/tahun)
export async function toggleSudahDitonton(id: number, currentStatus: boolean) {
  await prisma.film.update({
    where: { id },
    data: {
      sudahDitonton: !currentStatus,
    },
  });

  revalidatePath("/");
}

export async function updateFilm(formData: FormData) {
  const id = Number(formData.get("id"));
  const judul = String(formData.get("judul") ?? "").trim();
  const tahunRilis = Number(formData.get("tahunRilis"));
  const sudahDitonton = formData.get("sudahDitonton") === "on";

  if (!id || !judul || Number.isNaN(tahunRilis)) {
    return;
  }

  await prisma.film.update({
    where: { id },
    data: {
      judul,
      tahunRilis,
      sudahDitonton,
    },
  });

  revalidatePath("/");
}

// DELETE
export async function deleteFilm(id: number) {
  if (!id) return;

  await prisma.film.delete({
    where: { id },
  });

  revalidatePath("/");
}