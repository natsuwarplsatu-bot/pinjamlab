
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase_server";

const ZONA_WAKTU = "Asia/Jakarta";
const BATAS_JAM_MULAI = "07:00";
const BATAS_JAM_SELESAI = "17:00";
const MAKS_DURASI_MENIT = 180;
const MAKS_HARI_KE_DEPAN = 60;

function tanggalJakarta(): string {
  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA_WAKTU,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const nilai = (tipe: string) =>
    bagian.find((item) => item.type === tipe)?.value ?? "";

  return `${nilai("year")}-${nilai("month")}-${nilai("day")}`;
}

function tambahHari(tanggal: string, jumlah: number): string {
  const [tahun, bulan, hari] = tanggal.split("-").map(Number);
  const hasil = new Date(Date.UTC(tahun, bulan - 1, hari + jumlah));

  return [
    hasil.getUTCFullYear(),
    String(hasil.getUTCMonth() + 1).padStart(2, "0"),
    String(hasil.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

function tanggalValid(tanggal: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return false;

  const [tahun, bulan, hari] = tanggal.split("-").map(Number);
  const hasil = new Date(Date.UTC(tahun, bulan - 1, hari));

  return (
    hasil.getUTCFullYear() === tahun &&
    hasil.getUTCMonth() === bulan - 1 &&
    hasil.getUTCDate() === hari
  );
}

function hariAkhirPekan(tanggal: string): boolean {
  const [tahun, bulan, hari] = tanggal.split("-").map(Number);
  const hariDalamMinggu = new Date(
    Date.UTC(tahun, bulan - 1, hari)
  ).getUTCDay();

  return hariDalamMinggu === 0 || hariDalamMinggu === 6;
}

function menitDariJam(jam: string): number {
  const [jamAngka, menit] = jam.split(":").map(Number);
  return jamAngka * 60 + menit;
}

function waktuValid(jam: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(jam);
}

function gagal(pesan: string, status = 400) {
  return NextResponse.json({ pesan }, { status });
}

// ==========================================
// POST: Mengajukan peminjaman
// ==========================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const ruangId = Number(body?.ruang_id);
    const peminjam =
      typeof body?.peminjam === "string" ? body.peminjam.trim() : "";
    const keperluan =
      typeof body?.keperluan === "string" ? body.keperluan.trim() : "";
    const tanggal =
      typeof body?.tanggal === "string" ? body.tanggal : "";
    const mulai =
      typeof body?.mulai === "string" ? body.mulai : "";
    const selesai =
      typeof body?.selesai === "string" ? body.selesai : "";
    const jumlahOrang = Number(body?.jumlah_orang);

    // Validasi data wajib
    if (
      !Number.isInteger(ruangId) ||
      ruangId < 1 ||
      !peminjam ||
      !keperluan ||
      !tanggal ||
      !mulai ||
      !selesai ||
      !Number.isInteger(jumlahOrang) ||
      jumlahOrang < 1
    ) {
      return gagal("Semua formulir wajib diisi dengan benar.");
    }

    // Validasi nama peminjam: 3-40 karakter
    if (peminjam.length < 3 || peminjam.length > 40) {
      return gagal(
        "Nama peminjam harus terdiri dari 3 sampai 40 karakter."
      );
    }

    // Validasi keperluan: 5-120 karakter
    if (keperluan.length < 5 || keperluan.length > 120) {
      return gagal(
        "Keperluan harus terdiri dari 5 sampai 120 karakter."
      );
    }

    // Validasi tanggal
    if (!tanggalValid(tanggal)) {
      return gagal("Format tanggal peminjaman tidak valid.");
    }

    const hariIni = tanggalJakarta();
    const batasTanggal = tambahHari(hariIni, MAKS_HARI_KE_DEPAN);

    if (tanggal < hariIni) {
      return gagal("Tanggal peminjaman tidak boleh berada di masa lalu.");
    }

    if (tanggal > batasTanggal) {
      return gagal(
        "Peminjaman hanya dapat diajukan paling jauh 60 hari ke depan."
      );
    }

    if (hariAkhirPekan(tanggal)) {
      return gagal(
        "Peminjaman hanya dapat dilakukan pada hari Senin sampai Jumat."
      );
    }

    // Validasi jam
    if (!waktuValid(mulai) || !waktuValid(selesai)) {
      return gagal("Format jam peminjaman tidak valid.");
    }

    if (mulai < BATAS_JAM_MULAI || selesai > BATAS_JAM_SELESAI) {
      return gagal(
        "Jam peminjaman hanya tersedia antara pukul 07.00 sampai 17.00."
      );
    }

    const menitMulai = menitDariJam(mulai);
    const menitSelesai = menitDariJam(selesai);
    const durasi = menitSelesai - menitMulai;

    if (durasi <= 0) {
      return gagal("Jam selesai harus setelah jam mulai.");
    }

    if (durasi > MAKS_DURASI_MENIT) {
      return gagal(
        "Durasi peminjaman maksimal 3 jam. Silakan sesuaikan waktu."
      );
    }

    // Periksa ruangan
    const { data: ruang, error: errorRuang } = await supabaseAdmin
      .from("ruang")
      .select("id, nama, aktif, kapasitas")
      .eq("id", ruangId)
      .maybeSingle();

    if (errorRuang) {
      console.error("GAGAL MENGAMBIL RUANGAN:", {
        code: errorRuang.code,
        message: errorRuang.message,
        details: errorRuang.details,
        hint: errorRuang.hint,
      });

      return gagal("Tidak dapat memeriksa ketersediaan ruangan.", 500);
    }

    if (!ruang || !ruang.aktif) {
      return gagal(
        "Maaf, ruangan tersebut sedang tidak tersedia untuk peminjaman."
      );
    }

    if (jumlahOrang > Number(ruang.kapasitas)) {
      return gagal(
        `Jumlah orang melebihi kapasitas ruangan. Kapasitas ${ruang.nama} adalah ${ruang.kapasitas} orang.`
      );
    }

    // Periksa bentrok dengan peminjaman yang sudah disetujui.
    // Dua jadwal yang menempel tetap diperbolehkan.
    const { data: bentrok, error: errorBentrok } = await supabaseAdmin
      .from("peminjaman")
      .select("id")
      .eq("ruang_id", ruangId)
      .eq("tanggal", tanggal)
      .eq("status", "disetujui")
      .lt("mulai", selesai)
      .gt("selesai", mulai)
      .limit(1);

    if (errorBentrok) {
      console.error("GAGAL MEMERIKSA BENTROK JADWAL:", {
        code: errorBentrok.code,
        message: errorBentrok.message,
        details: errorBentrok.details,
        hint: errorBentrok.hint,
      });

      return gagal(
        "Tidak dapat memeriksa jadwal ruangan. Silakan coba kembali.",
        500
      );
    }

    if (bentrok && bentrok.length > 0) {
      return gagal(
        "Jadwal ruangan bentrok. Silakan pilih jam peminjaman lainnya.",
        409
      );
    }

    // Simpan pengajuan
    const { data, error } = await supabaseAdmin
      .from("peminjaman")
      .insert({
        ruang_id: ruangId,
        peminjam,
        keperluan,
        tanggal,
        mulai,
        selesai,
        jumlah_orang: jumlahOrang,
      })
      .select("id")
      .single();

    if (error) {
      console.error("DETAIL ERROR SUPABASE:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      // PostgreSQL exclusion constraint: jadwal bertumpuk
      if (error.code === "23P01") {
        return gagal(
          "Jadwal ruangan bentrok. Silakan pilih jam peminjaman lainnya.",
          409
        );
      }

      // PostgreSQL check constraint
      if (error.code === "23514") {
        return gagal(
          "Data pengajuan tidak memenuhi ketentuan. Periksa kembali formulir.",
          400
        );
      }

      return gagal(
        "Maaf, pengajuan belum berhasil disimpan. Silakan coba kembali.",
        500
      );
    }

    return NextResponse.json(
      {
        pesan:
          "Pengajuan peminjaman berhasil dikirim. Silakan tunggu persetujuan admin.",
        id: data.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("KESALAHAN API PEMINJAMAN:", error);

    return gagal("Terjadi kesalahan pada server.", 500);
  }
}

// ==========================================
// GET: Mengecek status peminjaman
// ==========================================

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const id = searchParams.get("id");
    const nama = searchParams.get("nama");

    if (!id || !nama?.trim()) {
      return gagal("ID dan nama peminjam wajib diisi.");
    }

    const { data, error } = await supabaseAdmin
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
      console.error("GAGAL MENGECEK PEMINJAMAN:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      return gagal("Gagal mengambil status peminjaman.", 500);
    }

    if (!data) {
      return NextResponse.json(
        {
          pesan:
            "Data peminjaman tidak ditemukan. Periksa ID dan nama peminjam.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("KESALAHAN PENGECEKAN:", error);

    return gagal("Terjadi kesalahan pada server.", 500);
  }
}
