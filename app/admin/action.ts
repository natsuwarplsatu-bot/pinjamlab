
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { supabaseAdmin } from "@/lib/supabase_server";
import { pastikanAdmin } from "@/lib/sesi";

function segarkan(id?: number) {
  revalidatePath("/");
  revalidatePath("/ruang");
  revalidatePath("/peminjaman");
  revalidatePath("/pinjam");
  revalidatePath("/admin");
  revalidatePath("/jadwal");

  if (id) {
    revalidatePath(`/ruang/${id}`);
  }
}

function kembaliDenganGalat(pesan: string): never {
  redirect("/admin?galat=" + encodeURIComponent(pesan));
}

export async function ubahStatusPeminjaman(formData: FormData) {
  await pastikanAdmin();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "");
  const alasan = String(formData.get("alasan_tolak") ?? "").trim();

  if (!Number.isInteger(id) || id <= 0) {
    kembaliDenganGalat("ID peminjaman tidak valid.");
  }

  if (!["disetujui", "ditolak"].includes(status)) {
    kembaliDenganGalat("Status peminjaman tidak valid.");
  }

  if (status === "ditolak" && alasan.length < 5) {
    kembaliDenganGalat(
      "Alasan penolakan wajib diisi minimal 5 karakter."
    );
  }

  // Ambil data pengajuan
  const { data: peminjaman, error: errorCek } = await supabaseAdmin
    .from("peminjaman")
    .select("id, ruang_id, tanggal, mulai, selesai, status")
    .eq("id", id)
    .maybeSingle();

  if (errorCek || !peminjaman) {
    kembaliDenganGalat("Data peminjaman tidak ditemukan.");
  }

  if (peminjaman.status !== "menunggu") {
    kembaliDenganGalat("Pengajuan ini sudah diproses.");
  }

  // Periksa jadwal bentrok sebelum menyetujui
  if (status === "disetujui") {
    const { data: bentrok, error: errorBentrok } = await supabaseAdmin
      .from("peminjaman")
      .select("id")
      .eq("ruang_id", peminjaman.ruang_id)
      .eq("tanggal", peminjaman.tanggal)
      .eq("status", "disetujui")
      .neq("id", id)
      .lt("mulai", peminjaman.selesai)
      .gt("selesai", peminjaman.mulai)
      .limit(1);

    if (errorBentrok) {
      console.error("Gagal memeriksa jadwal:", errorBentrok.message);
      kembaliDenganGalat("Gagal memeriksa jadwal ruangan.");
    }

    if (bentrok && bentrok.length > 0) {
      kembaliDenganGalat(
        "Tidak dapat menyetujui peminjaman. Jadwal ruangan sudah digunakan oleh peminjaman lain yang telah disetujui."
      );
    }
  }

  // Ubah status hanya jika masih menunggu
  const { data: hasilUpdate, error: errorUpdate } = await supabaseAdmin
    .from("peminjaman")
    .update({
      status,
      alasan_tolak: status === "ditolak" ? alasan : null,
    })
    .eq("id", id)
    .eq("status", "menunggu")
    .select("id");

  if (errorUpdate) {
    console.error("Gagal mengubah status:", errorUpdate);

    // PostgreSQL exclusion constraint untuk jadwal bentrok
    if (errorUpdate.code === "23P01") {
      kembaliDenganGalat(
        "Peminjaman tidak dapat disetujui karena jadwal ruangan bertabrakan dengan peminjaman lain yang sudah disetujui."
      );
    }

    kembaliDenganGalat("Gagal mengubah status peminjaman.");
  }

  if (!hasilUpdate || hasilUpdate.length === 0) {
    kembaliDenganGalat(
      "Pengajuan sudah diproses oleh admin lain. Silakan muat ulang halaman."
    );
  }

  segarkan(peminjaman.ruang_id);

  redirect(
    "/admin?info=" +
      encodeURIComponent(
        status === "disetujui"
          ? "Peminjaman berhasil disetujui."
          : "Peminjaman berhasil ditolak."
      )
  );
}

export async function hapusPeminjaman(formData: FormData) {
  await pastikanAdmin();

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    kembaliDenganGalat("ID peminjaman tidak valid.");
  }

  const { error } = await supabaseAdmin
    .from("peminjaman")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Gagal menghapus peminjaman:", error.message);
    kembaliDenganGalat("Gagal menghapus pengajuan peminjaman.");
  }

  segarkan();

  redirect(
    "/admin?info=" +
      encodeURIComponent("Pengajuan peminjaman berhasil dihapus.")
  );
}
