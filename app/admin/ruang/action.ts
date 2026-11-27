"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { supabaseAdmin } from "@/lib/supabase_server";
import { pastikanAdmin } from "@/lib/sesi";

function kembaliDenganPesan(
  jenis: "info" | "galat",
  pesan: string
): never {
  redirect(`/admin/ruang?${jenis}=${encodeURIComponent(pesan)}`);
}

export async function tambahRuang(formData: FormData) {
  await pastikanAdmin();

  const nama = String(formData.get("nama") ?? "").trim();
  const jenis = String(formData.get("jenis") ?? "").trim();
  const kapasitas = Number(formData.get("kapasitas"));
  const lokasi = String(formData.get("lokasi") ?? "").trim();

  if (!nama || !jenis || !lokasi) {
    kembaliDenganPesan("galat", "Semua kolom wajib diisi.");
  }

  if (!["lab", "kelas", "aula"].includes(jenis)) {
    kembaliDenganPesan("galat", "Jenis ruangan tidak valid.");
  }

  if (!Number.isInteger(kapasitas) || kapasitas < 1) {
    kembaliDenganPesan("galat", "Kapasitas harus berupa angka minimal 1.");
  }

  const { error } = await supabaseAdmin
    .from("ruang")
    .insert({
      nama,
      jenis,
      kapasitas,
      lokasi,
      aktif: true,
    });

  if (error) {
    console.error("Gagal menambahkan ruang:", error.message);
    kembaliDenganPesan("galat", "Gagal menambahkan ruangan.");
  }

  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  revalidatePath("/pinjam");

  kembaliDenganPesan("info", "Ruangan berhasil ditambahkan.");
}

export async function ubahStatusRuang(formData: FormData) {
  await pastikanAdmin();

  const id = Number(formData.get("id"));
  const aktifValue = String(formData.get("aktif"));

  if (!Number.isInteger(id) || id < 1) {
    kembaliDenganPesan("galat", "ID ruangan tidak valid.");
  }

  if (!["true", "false"].includes(aktifValue)) {
    kembaliDenganPesan("galat", "Status ruangan tidak valid.");
  }

  const aktif = aktifValue === "true";

  const { error } = await supabaseAdmin
    .from("ruang")
    .update({ aktif })
    .eq("id", id);

  if (error) {
    console.error("Gagal mengubah status ruang:", error.message);
    kembaliDenganPesan("galat", "Gagal mengubah status ruangan.");
  }

  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  revalidatePath("/pinjam");

  kembaliDenganPesan(
    "info",
    aktif
      ? "Ruangan berhasil diaktifkan."
      : "Ruangan berhasil dinonaktifkan."
  );
}

export async function hapusRuang(formData: FormData) {
  await pastikanAdmin();

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id < 1) {
    kembaliDenganPesan("galat", "ID ruangan tidak valid.");
  }

  const { error } = await supabaseAdmin
    .from("ruang")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Gagal menghapus ruang:", error.message);

    if (error.code === "23503") {
      kembaliDenganPesan(
        "galat",
        "Ruangan tidak dapat dihapus karena masih memiliki data peminjaman. Nonaktifkan ruangan sebagai gantinya."
      );
    }

    kembaliDenganPesan("galat", "Gagal menghapus ruangan.");
  }

  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  revalidatePath("/pinjam");

  kembaliDenganPesan("info", "Ruangan berhasil dihapus.");
}