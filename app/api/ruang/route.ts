
import { NextResponse } from "next/server";
import { ambilRuang } from "@/data/ambil";

export async function GET() {
  try {
    const ruang = await ambilRuang();

    return NextResponse.json(ruang);
  } catch (error) {
    console.error("Gagal mengambil data ruang:", error);

    return NextResponse.json(
      { pesan: "Gagal mengambil data ruang" },
      { status: 500 }
    );
  }
}
