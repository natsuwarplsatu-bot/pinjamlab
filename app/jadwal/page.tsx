
import { Suspense } from "react";
import { supabaseAdmin } from "@/lib/supabase_server";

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
      <p className="rounded-lg bg-red-100 p-4 text-red-700">
        Gagal mengambil jadwal peminjaman.
      </p>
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

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
         

          <h1 className="mt-4 text-3xl font-bold text-slate-900">
            Jadwal Penggunaan Ruangan
          </h1>

          <p className="mt-2 text-slate-600">
            Lihat jadwal peminjaman ruangan yang telah disetujui
            oleh admin.
          </p>
        </div>

        <div className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total jadwal disetujui
          </p>

          <p className="mt-1 text-3xl font-bold text-blue-600">
            {semuaPeminjaman?.length ?? 0}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="p-4">No.</th>
                <th className="p-4">Ruangan</th>
                <th className="p-4">Peminjam</th>
                <th className="p-4">Tanggal</th>
                <th className="p-4">Waktu</th>
                <th className="p-4">Keperluan</th>
                <th className="p-4">Jumlah Orang</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {semuaPeminjaman && semuaPeminjaman.length > 0 ? (
                semuaPeminjaman.map((item, index) => {
                  const ruang = daftarRuang.find(
                    (r) => r.id === item.ruang_id
                  );

                  return (
                    <tr key={item.id} className="border-t hover:bg-slate-50">
                      <td className="p-4">{index + 1}</td>

                      <td className="p-4 font-medium text-slate-900">
                        {ruang?.nama ?? `Ruang ${item.ruang_id}`}
                      </td>

                      <td className="p-4">{item.peminjam}</td>

                      <td className="p-4 whitespace-nowrap">
                        {new Date(
                          `${item.tanggal}T00:00:00`
                        ).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {String(item.mulai).slice(0, 5)} -{" "}
                        {String(item.selesai).slice(0, 5)}
                      </td>

                      <td className="p-4">{item.keperluan}</td>

                      <td className="p-4">
                        {item.jumlah_orang} orang
                      </td>

                      <td className="p-4">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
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
                    className="p-8 text-center text-slate-500"
                  >
                    Belum ada jadwal peminjaman yang disetujui.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Jadwal ini menampilkan pengajuan yang telah disetujui
          oleh admin PinjamLab.
        </p>
      </div>
    </main>
  );
}

export default function HalamanJadwal() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 px-6 py-12">
          <div className="mx-auto max-w-6xl">
            <p className="text-slate-600">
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
