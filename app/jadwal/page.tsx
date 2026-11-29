import { Suspense } from "react";
import { supabaseAdmin } from "@/lib/supabase_server";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Jadwal Peminjaman",
    template: "%s · PinjamLab",
  },
};

async function IsiJadwal() {
  const { data: semuaPeminjaman, error } = await supabaseAdmin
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
      status
    `)
    .eq("status", "disetujui")
    .order("tanggal", { ascending: true })
    .order("mulai", { ascending: true });

  if (error) {
    console.error("Gagal mengambil jadwal:", error.message);

    return (
      <div className="rounded-xl border border-red-200 bg-white p-5 text-sm text-red-600">
        Gagal mengambil jadwal peminjaman. Silakan coba beberapa saat lagi.
      </div>
    );
  }

  const daftarIdRuang = [
    ...new Set(
      (semuaPeminjaman ?? []).map((item) => item.ruang_id)
    ),
  ];

  const { data: semuaRuang, error: errorRuang } =
    daftarIdRuang.length > 0
      ? await supabaseAdmin
          .from("ruang")
          .select("id, nama")
          .in("id", daftarIdRuang)
      : { data: [], error: null };

  if (errorRuang) {
    console.error("Gagal mengambil nama ruang:", errorRuang.message);
  }

  const daftarRuang = semuaRuang ?? [];
  const totalJadwal = semuaPeminjaman?.length ?? 0;

  return (
    <main className="min-h-screen bg-white px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-700">
            Informasi Peminjaman
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Jadwal Penggunaan Ruangan
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-500">
            Lihat daftar jadwal penggunaan ruangan yang telah
            disetujui oleh admin PinjamLab.
          </p>
        </div>

        {/* Ringkasan */}
        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-500">
              Total jadwal disetujui
            </p>

            <p className="mt-1 text-3xl font-bold tabular-nums text-gray-900">
              {totalJadwal}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-green-700">
              Jadwal terkonfirmasi
            </span>
          </div>
        </div>

        {/* Tabel Jadwal */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-900">
              Daftar Jadwal Peminjaman
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Data pengajuan yang sudah mendapatkan persetujuan admin.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">No.</th>
                  <th className="px-5 py-4">Ruangan</th>
                  <th className="px-5 py-4">Peminjam</th>
                  <th className="px-5 py-4">Tanggal</th>
                  <th className="px-5 py-4">Waktu</th>
                  <th className="px-5 py-4">Keperluan</th>
                  <th className="px-5 py-4">Jumlah Orang</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {semuaPeminjaman && semuaPeminjaman.length > 0 ? (
                  semuaPeminjaman.map((item, index) => {
                    const ruang = daftarRuang.find(
                      (r) => r.id === item.ruang_id
                    );

                    return (
                      <tr
                        key={item.id}
                        className="transition-colors duration-150 hover:bg-gray-50"
                      >
                        <td className="px-5 py-4 text-gray-500">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4 font-medium text-gray-900">
                          {ruang?.nama ?? `Ruang ${item.ruang_id}`}
                        </td>

                        <td className="px-5 py-4 text-gray-700">
                          {item.peminjam}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                          {new Date(
                            `${item.tanggal}T00:00:00`
                          ).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                          {String(item.mulai).slice(0, 5)} –{" "}
                          {String(item.selesai).slice(0, 5)}
                        </td>

                        <td className="max-w-xs px-5 py-4 text-gray-700">
                          {item.keperluan}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                          {item.jumlah_orang} orang
                        </td>

                        <td className="px-5 py-4">
                          <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                            Disetujui
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-5 py-16 text-center"
                    >
                      <p className="font-medium text-gray-700">
                        Belum ada jadwal peminjaman
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Jadwal akan ditampilkan setelah pengajuan disetujui admin.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 bg-white px-5 py-3">
            <p className="text-xs text-gray-500">
              Menampilkan {totalJadwal} jadwal peminjaman yang disetujui.
            </p>
          </div>
        </section>

        <p className="mt-5 text-xs leading-relaxed text-gray-400">
          Informasi jadwal diperbarui berdasarkan data persetujuan
          admin PinjamLab.
        </p>
      </div>
    </main>
  );
}

export default function HalamanJadwal() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-white px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm text-gray-500">
              Memuat jadwal peminjaman...
            </p>
          </div>
        </main>
      }
    >
      <IsiJadwal />
    </Suspense>
  );
}