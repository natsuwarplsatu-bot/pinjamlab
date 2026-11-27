
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { supabaseAdmin } from "@/lib/supabase_server";
import { pastikanAdmin } from "@/lib/sesi";

function segarkan(id?: number) {
  revalidatePath("/");
  revalidatePath("/ruang");
  revalidatePath("/peminjaman");
  revalidatePath("/cek");
  revalidatePath("/admin");
  revalidatePath("/jadwal");

  if (id) {
    revalidatePath(`/ruang/${id}`);
  }
}

export async function ubahStatusPeminjaman(
  formData: FormData
) {
  await pastikanAdmin();

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "");
  const alasan = String(
    formData.get("alasan_tolak") ?? ""
  ).trim();

  if (!Number.isInteger(id) || id <= 0) {
    redirect(
      "/admin?galat=" +
        encodeURIComponent("ID peminjaman tidak valid.")
    );
  }

  if (!["disetujui", "ditolak"].includes(status)) {
    redirect(
      "/admin?galat=" +
        encodeURIComponent("Status peminjaman tidak valid.")
    );
  }

  if (status === "ditolak" && alasan.length < 3) {
    redirect(
      "/admin?galat=" +
        encodeURIComponent("Alasan penolakan wajib diisi.")
    );
  }

  const { data: peminjaman, error: errorCek } =
    await supabaseAdmin
      .from("peminjaman")
      .select("id, status")
      .eq("id", id)
      .maybeSingle();

  if (errorCek || !peminjaman) {
    redirect(
      "/admin?galat=" +
        encodeURIComponent("Data peminjaman tidak ditemukan.")
    );
  }

  if (peminjaman.status !== "menunggu") {
    redirect(
      "/admin?galat=" +
        encodeURIComponent("Pengajuan ini sudah diproses.")
    );
  }

  const { error } = await supabaseAdmin
    .from("peminjaman")
    .update({
      status,
      alasan_tolak: status === "ditolak" ? alasan : null,
    })
    .eq("id", id);

  if (error) {
    console.error("Gagal mengubah status:", error.message);

    redirect(
      "/admin?galat=" +
        encodeURIComponent(
          "Gagal mengubah status: " + error.message
        )
    );
  }

  segarkan();

  redirect(
    "/admin?info=" +
      encodeURIComponent(
        status === "disetujui"
          ? "Peminjaman berhasil disetujui."
          : "Peminjaman berhasil ditolak."
      )
  );
}

export async function hapusPeminjaman(
  formData: FormData
) {
  await pastikanAdmin();

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    redirect("/admin?galat=ID+peminjaman+tidak+valid.");
  }

  const { error } = await supabaseAdmin
    .from("peminjaman")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Gagal menghapus peminjaman:", error.message);

    redirect(
      "/admin?galat=" +
        encodeURIComponent(
          "Gagal menghapus: " + error.message
        )
    );
  }

  segarkan();

  redirect(
    "/admin?info=" +
      encodeURIComponent("Pengajuan peminjaman dihapus.")
  );
}
