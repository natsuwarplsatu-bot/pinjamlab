
import { Suspense } from "react";
import { ambilRuang } from "@/data/ambil";
import FormPinjam from "@/components/FormPinjam";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ajukan Peminjaman",
};

type Props = {
  searchParams: Promise<{
    ruang_id?: string;
  }>;
};

async function IsiHalamanPeminjaman({ searchParams }: Props) {
  const params = await searchParams;
  const semuaRuang = await ambilRuang();

  const idDariUrl = params.ruang_id
    ? Number(params.ruang_id)
    : 0;

  const ruangIdAwal =
    Number.isInteger(idDariUrl) && idDariUrl > 0
      ? idDariUrl
      : 0;

  return (
    <main className="min-h-screen bg-white px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header Halaman */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-700">
            Layanan Peminjaman
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Ajukan Peminjaman
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500">
            Isi formulir berikut dengan lengkap untuk mengajukan
            penggunaan ruangan. Pengajuan akan diperiksa oleh admin
            sebelum mendapatkan persetujuan.
          </p>
        </div>

        {/* Informasi */}
        <div className="mb-6 rounded-xl border border-blue-100 bg-blue-50/50 px-5 py-4">
          <p className="text-sm font-medium text-gray-800">
            Informasi Pengajuan
          </p>

          <p className="mt-1 text-sm leading-relaxed text-gray-600">
            Ruangan dapat dipilih secara otomatis dari halaman detail
            atau diganti langsung melalui formulir peminjaman.
          </p>
        </div>

        {/* Form Pengajuan */}
        <FormPinjam
          daftarRuang={semuaRuang}
          ruangIdAwal={ruangIdAwal}
        />

        <p className="mt-5 text-center text-xs leading-relaxed text-gray-400">
          PinjamLab · Sistem Informasi Peminjaman Ruangan
        </p>
      </div>
    </main>
  );
}

export default function HalamanPeminjaman({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-white px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-gray-500">
              Memuat data peminjaman...
            </p>
          </div>
        </main>
      }
    >
      <IsiHalamanPeminjaman searchParams={searchParams} />
    </Suspense>
  );
}
