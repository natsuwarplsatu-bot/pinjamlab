import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ambilRuangById,
  ambilJadwalRuang,
} from "@/data/ambil";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Detail Ruang",
    template: "%s · PinjamLab",
  },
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
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/ruang"
          className="mb-6 inline-block text-sm text-blue-600 hover:underline"
        >
          ← Kembali ke Daftar Ruang
        </Link>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm capitalize text-blue-700">
              {ruang.jenis}
            </span>

            <span className="text-sm text-green-600">
              Aktif
            </span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            {ruang.nama}
          </h1>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-sm text-gray-400">Lokasi</p>
              <p className="mt-1 font-medium text-gray-800">
                {ruang.lokasi}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Kapasitas</p>
              <p className="mt-1 font-medium text-gray-800">
                {ruang.kapasitas} orang
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Jenis Ruang</p>
              <p className="mt-1 font-medium capitalize text-gray-800">
                {ruang.jenis}
              </p>
            </div>
          </div>

          <Link
            href={`/pinjam?ruang_id=${ruang.id}`}
            className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Ajukan Peminjaman
          </Link>
        </section>

        <section className="mt-8 rounded-xl border bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Jadwal Penggunaan Ruang
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Jadwal peminjaman yang telah disetujui.
            </p>
          </div>

          {jadwal.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-gray-600">
                    <th className="p-3">Tanggal</th>
                    <th className="p-3">Jam Mulai</th>
                    <th className="p-3">Jam Selesai</th>
                    <th className="p-3">Jumlah Orang</th>
                  </tr>
                </thead>

                <tbody>
                  {jadwal.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="p-3">
                        {new Date(
                          `${item.tanggal}T00:00:00`
                        ).toLocaleDateString("id-ID")}
                      </td>

                      <td className="p-3">
                        {item.mulai}
                      </td>

                      <td className="p-3">
                        {item.selesai}
                      </td>

                      <td className="p-3">
                        {item.jumlah_orang} orang
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-lg bg-gray-50 py-10 text-center">
              <p className="font-medium text-gray-700">
                Belum ada jadwal peminjaman.
              </p>
              <p className="mt-1 text-sm text-gray-400">
                Ruangan belum memiliki jadwal yang disetujui.
              </p>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}