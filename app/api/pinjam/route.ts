
import { NextResponse } from "next/server";
import { ambilPeminjaman } from "@/data/ambil";

export async function GET() {
  try {
    const peminjaman = await ambilPeminjaman();

    return NextResponse.json(peminjaman);
  } catch (error) {
    console.error("Gagal mengambil data peminjaman:", error);

    return NextResponse.json(
      { pesan: "Gagal mengambil data peminjaman" },
      { status: 500 }
    );
  }
}
