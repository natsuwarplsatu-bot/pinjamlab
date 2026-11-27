import { supabaseAdmin } from "@/lib/supabase_server";

// Mengambil semua ruang aktif
export async function ambilRuang(jenis?: string) {
  let query = supabaseAdmin
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .order("id", { ascending: true });

  if (jenis && ["lab", "kelas", "aula"].includes(jenis)) {
    query = query.eq("jenis", jenis);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Gagal mengambil data ruang:", error.message);
    throw new Error("Gagal mengambil daftar ruang");
  }

  return data ?? [];
}

// Mengambil detail ruang berdasarkan ID
export async function ambilRuangById(id: string) {
  const { data, error } = await supabaseAdmin
    .from("ruang")
    .select("*")
    .eq("id", id)
    .eq("aktif", true)
    .maybeSingle();

  if (error) {
    console.error("Gagal mengambil detail ruang:", error.message);
    throw new Error("Gagal mengambil detail ruang");
  }

  return data;
}

// Mengambil jadwal yang sudah disetujui untuk satu ruang
export async function ambilJadwalRuang(ruangId: string) {
  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("id, tanggal, mulai, selesai, jumlah_orang, status")
    .eq("ruang_id", ruangId)
    .eq("status", "disetujui")
    .order("tanggal", { ascending: true })
    .order("mulai", { ascending: true });

  if (error) {
    console.error("Gagal mengambil jadwal ruang:", error.message);
    throw new Error("Gagal mengambil jadwal ruang");
  }

  return data ?? [];
}