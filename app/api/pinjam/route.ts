
import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase_server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      ruang_id,
      peminjam,
      keperluan,
      tanggal,
      mulai,
      selesai,
      jumlah_orang,
    } = body;

    if (
      !ruang_id ||
      !peminjam?.trim() ||
      !keperluan?.trim() ||
      !tanggal ||
      !mulai ||
      !selesai ||
      !Number.isInteger(Number(jumlah_orang)) ||
      Number(jumlah_orang) < 1
    ) {
      return NextResponse.json(
        { pesan: "Semua formulir wajib diisi dengan benar." },
        { status: 400 }
      );
    }

    if (mulai >= selesai) {
      return NextResponse.json(
        { pesan: "Jam selesai harus setelah jam mulai." },
        { status: 400 }
      );
    }

    const { data: ruang, error: errorRuang } =
      await supabaseServer
        .from("ruang")
        .select("id, aktif, kapasitas")
        .eq("id", ruang_id)
        .maybeSingle();

    if (errorRuang || !ruang || !ruang.aktif) {
      return NextResponse.json(
        { pesan: "Ruangan tidak tersedia." },
        { status: 400 }
      );
    }

    if (Number(jumlah_orang) > ruang.kapasitas) {
      return NextResponse.json(
        { pesan: "Jumlah orang melebihi kapasitas ruangan." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseServer
      .from("peminjaman")
      .insert({
        ruang_id: Number(ruang_id),
        peminjam: peminjam.trim(),
        keperluan: keperluan.trim(),
        tanggal,
        mulai,
        selesai,
        jumlah_orang: Number(jumlah_orang),
      })
      .select("id")
      .single();

    if (error) {
      console.error("Gagal menyimpan peminjaman:", error.message);

      return NextResponse.json(
        { pesan: "Gagal menyimpan pengajuan peminjaman." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        pesan: "Pengajuan peminjaman berhasil.",
        id: data.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Kesalahan API peminjaman:", error);

    return NextResponse.json(
      { pesan: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");
    const nama = searchParams.get("nama");

    if (!id || !nama?.trim()) {
      return NextResponse.json(
        { pesan: "ID dan nama peminjam wajib diisi." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseServer
      .from("peminjaman")
      .select(`
        id,
        ruang_id,
        peminjam,
        keperluan,
        tanggal,
        mulai,
        selesai,
        jumlah_orang,
        status,
        alasan_tolak,
        dibuat
      `)
      .eq("id", id)
      .ilike("peminjam", nama.trim())
      .maybeSingle();

    if (error) {
      console.error("Gagal mengecek peminjaman:", error.message);

      return NextResponse.json(
        { pesan: "Gagal mengambil status peminjaman." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { pesan: "Data peminjaman tidak ditemukan. Periksa ID dan nama peminjam." },
        { status: 404 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Kesalahan pengecekan:", error);

    return NextResponse.json(
      { pesan: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
