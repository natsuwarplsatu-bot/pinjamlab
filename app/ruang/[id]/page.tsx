
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ambilRuangById,
  ambilJadwalRuang,
} from "@/data/ambil";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Detail Ruang",
};

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function DetailRuang({ params }: Props) {
  const { id } = await params;

  const ruang = await ambilRuangById(id);

  if (!ruang) {
    notFound();
  }

  const jadwal = await ambilJadwalRuang(id);

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">

        {/* Navigasi */}
        <div className="mb-6">
          <Link
            href="/ruang"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <span>←</span>
            Kembali ke Daftar Ruang
          </Link>
        </div>

        {/* Informasi Ruang */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-6 py-6 sm:px-8 sm:py-8">
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                {ruang.jenis}
              </span>

              <span className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                ruang.aktif
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}>
                {ruang.aktif ? "Aktif" : "Tidak Aktif"}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
              {ruang.nama}
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Informasi lengkap dan jadwal penggunaan ruang
              yang tersedia di PinjamLab.
            </p>
          </div>

          <div className="grid gap-4 p-6 sm:grid-cols-3 sm:px-8 sm:py-7">

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Lokasi Ruang
              </p>
              <p className="mt-2 font-semibold text-slate-800">
                {ruang.lokasi}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Kapasitas
              </p>
              <p className="mt-2 font-semibold text-slate-800">
                {ruang.kapasitas} orang
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Jenis Ruang
              </p>
              <p className="mt-2 font-semibold capitalize text-slate-800">
                {ruang.jenis}
              </p>
            </div>

          </div>

          <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Ingin menggunakan ruangan ini?
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Ajukan permohonan peminjaman melalui PinjamLab.
              </p>
            </div>

            {ruang.aktif ? (
              <Link
                href={`/pinjam?ruang_id=${ruang.id}`}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Ajukan Peminjaman →
              </Link>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center justify-center rounded-lg bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-400">
                Ruangan Tidak Tersedia
              </span>
            )}
          </div>
        </section>

        {/* Jadwal Penggunaan */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-6 py-6 sm:px-8">
            <h2 className="text-lg font-bold text-slate-800">
              Jadwal Penggunaan Ruang
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Daftar jadwal peminjaman yang telah disetujui.
            </p>
          </div>

          {jadwal.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-6 py-4">Tanggal</th>
                    <th className="px-6 py-4">Jam Mulai</th>
                    <th className="px-6 py-4">Jam Selesai</th>
                    <th className="px-6 py-4">Jumlah Orang</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {jadwal.map((item) => (
                    <tr
                      key={item.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-700">
                        {new Date(
                          `${item.tanggal}T00:00:00`
                        ).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {item.mulai}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {item.selesai}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {item.jumlah_orang} orang
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="px-6 py-14 text-center sm:px-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
                —
              </div>

              <h3 className="mt-4 font-semibold text-slate-800">
                Belum Ada Jadwal Peminjaman
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                Ruangan ini belum memiliki jadwal penggunaan
                yang disetujui. Kamu dapat mengajukan peminjaman
                jika ruangan tersedia.
              </p>
            </div>
          )}

          {jadwal.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-3">
              <p className="text-xs text-slate-500">
                Total {jadwal.length} jadwal peminjaman yang disetujui.
              </p>
            </div>
          )}

        </section>

      </div>
    </main>
  );
}
