
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ambilRuangById } from "@/data/ambil";
import FormPinjam from "@/components/FormPinjam";

type Props = {
  searchParams: Promise<{
    ruang_id?: string;
  }>;
};

export default function HalamanPinjam({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 px-6 py-10">
          <div className="mx-auto max-w-5xl">
            <p className="text-sm text-gray-500">
              Memuat formulir peminjaman...
            </p>
          </div>
        </main>
      }
    >
      <KontenPinjam searchParams={searchParams} />
    </Suspense>
  );
}

async function KontenPinjam({ searchParams }: Props) {
  await connection();

  const params = await searchParams;
  const ruangId = Number(params.ruang_id);

  if (
    !params.ruang_id ||
    !Number.isSafeInteger(ruangId) ||
    ruangId <= 0
  ) {
    notFound();
  }

  const ruang = await ambilRuangById(String(ruangId));

  if (!ruang) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Ajukan Peminjaman
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Lengkapi formulir pengajuan penggunaan ruangan.
          </p>
        </div>

        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">
            Ruangan yang dipilih
          </p>

          <h2 className="mt-1 text-lg font-semibold text-gray-900">
            {ruang.nama}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {ruang.jenis} · Kapasitas {ruang.kapasitas} orang
          </p>
        </div>

        <FormPinjam ruangId={ruangId} />
      </div>
    </main>
  );
}
