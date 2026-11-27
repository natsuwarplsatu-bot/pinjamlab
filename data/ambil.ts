import type { Ruang } from "@/data/ruang";
import { supabase } from "@/lib/supabase";
import { supabaseAdmin } from "@/lib/supabase_server";

export async function ambilRuang() {
  const { data, error } = await supabase
    .from("ruang")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("Gagal mengambil data ruang:", error.message);
    return [];
  }

  return data;
}

export async function ambilPeminjaman() {
  const db = supabaseAdmin; // sebelumnya: await supabaseAdmin()

  const { data, error } = await db
    .from("peminjaman")
    .select("*")
    .order("tanggal", { ascending: true });

  if (error) {
    console.error("Gagal mengambil data peminjaman:", error.message);
    return [];
  }

  return data;
}