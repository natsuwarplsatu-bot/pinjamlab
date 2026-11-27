
import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";

import { supabaseAdmin } from "@/lib/supabase_server";
import { pastikanAdmin } from "@/lib/sesi";
import {
  ubahStatusPeminjaman,
  hapusPeminjaman,
} from "@/app/admin/action";
import FormKonfirmasi from "@/components/FormKonfirmasi";

type Props = PageProps<"/admin">;

async function IsiAdmin({ searchParams }: Props) {
  await connection();
  await pastikanAdmin();

  const { info, galat, q, status } = await searchParams;

  const kataKunci = typeof q === "string" ? q.trim() : "";
  const filterStatus = typeof status === "string" ? status : "";

  const { data, error } = await supabaseAdmin
    .from("peminjaman")
    .select("*")
    .order("dibuat", { ascending: false });

  if (error) {
    console.error("Gagal mengambil peminjaman:", error.message);
  }

  const semuaPeminjaman = data ?? [];

  const totalPeminjaman = semuaPeminjaman.length;

  const totalMenunggu = semuaPeminjaman.filter(
    (item) => item.status === "menunggu"
  ).length;

  const totalDisetujui = semuaPeminjaman.filter(
    (item) => item.status === "disetujui"
  ).length;

  const totalDitolak = semuaPeminjaman.filter(
    (item) => item.status === "ditolak"
  ).length;

  const peminjaman = semuaPeminjaman.filter((item) => {
    const nama = String(item.peminjam ?? "").toLowerCase();
    const id = String(item.id ?? "");

    const cocokKataKunci =
      nama.includes(kataKunci.toLowerCase()) ||
      id.includes(kataKunci);

    const cocokStatus =
      !["menunggu", "disetujui", "ditolak"].includes(filterStatus) ||
      item.status === filterStatus;

    return cocokKataKunci && cocokStatus;
  });

  return (
    <div className="space-y-7">
      {/* Judul halaman dan tombol daftar ruang */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Kelola Peminjaman
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Ringkasan dan pengelolaan pengajuan peminjaman ruangan.
          </p>
        </div>

        <Link
          href="/admin/ruang"
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
        >
          Lihat Daftar Ruangan
        </Link>
      </div>

      {/* Notifikasi */}
      {typeof info === "string" && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {info}
        </div>
      )}

      {typeof galat === "string" && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {galat}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Gagal mengambil data peminjaman.
        </div>
      )}

      {/* Statistik */}
      <section>
        <h2 className="mb-3 text-base font-semibold text-gray-900">
          Ringkasan Peminjaman
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Total Peminjaman</p>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {totalPeminjaman}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Seluruh pengajuan
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-yellow-700">Menunggu</p>
            <p className="mt-3 text-3xl font-bold text-yellow-700">
              {totalMenunggu}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Menunggu persetujuan admin
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-green-700">Disetujui</p>
            <p className="mt-3 text-3xl font-bold text-green-700">
              {totalDisetujui}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Peminjaman disetujui
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-red-700">Ditolak</p>
            <p className="mt-3 text-3xl font-bold text-red-700">
              {totalDitolak}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Peminjaman ditolak
            </p>
          </div>
        </div>
      </section>

      {/* Daftar pengajuan */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Daftar Pengajuan
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Cari dan kelola pengajuan peminjaman ruangan.
          </p>
        </div>

        {/* Pencarian dan filter */}
        <form
          action="/admin"
          method="GET"
          className="mb-5 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row"
        >
          <input
            type="search"
            name="q"
            defaultValue={kataKunci}
            placeholder="Cari nama atau ID peminjam..."
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <select
            name="status"
            defaultValue={filterStatus}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="">Semua status</option>
            <option value="menunggu">Menunggu</option>
            <option value="disetujui">Disetujui</option>
            <option value="ditolak">Ditolak</option>
          </select>

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Cari
          </button>

          {(kataKunci || filterStatus) && (
            <a
              href="/admin"
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-center text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              Reset
            </a>
          )}
        </form>

        {/* Tabel */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-4 font-semibold">ID</th>
                  <th className="px-4 py-4 font-semibold">Peminjam</th>
                  <th className="px-4 py-4 font-semibold">Ruang</th>
                  <th className="px-4 py-4 font-semibold">Tanggal</th>
                  <th className="px-4 py-4 font-semibold">Waktu</th>
                  <th className="px-4 py-4 font-semibold">Keperluan</th>
                  <th className="px-4 py-4 font-semibold">Jumlah</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Aksi</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {peminjaman.length > 0 ? (
                  peminjaman.map((item) => (
                    <tr
                      key={item.id}
                      className="align-top transition hover:bg-gray-50/70"
                    >
                      <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-700">
                        #{item.id}
                      </td>

                      <td className="px-4 py-4 font-medium text-gray-900">
                        {item.peminjam}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {item.ruang_id}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                        {item.tanggal}
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                        {String(item.mulai).slice(0, 5)} -{" "}
                        {String(item.selesai).slice(0, 5)}
                      </td>

                      <td className="max-w-56 px-4 py-4 text-gray-600">
                        <p className="whitespace-normal">
                          {item.keperluan}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                        {item.jumlah_orang} orang
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={
                            item.status === "disetujui"
                              ? "inline-flex rounded-md bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700"
                              : item.status === "ditolak"
                                ? "inline-flex rounded-md bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700"
                                : "inline-flex rounded-md bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-700"
                          }
                        >
                          {item.status ?? "menunggu"}
                        </span>

                        {item.alasan_tolak && (
                          <p className="mt-2 max-w-48 whitespace-normal text-xs text-red-600">
                            Alasan: {item.alasan_tolak}
                          </p>
                        )}
                      </td>

                      <td className="min-w-44 space-y-2 px-4 py-4">
                        {item.status === "menunggu" && (
                          <>
                            <FormKonfirmasi
                              action={ubahStatusPeminjaman}
                              pesan={`Setujui pengajuan peminjaman dari ${item.peminjam}?`}
                            >
                              <input
                                type="hidden"
                                name="id"
                                value={item.id}
                              />
                              <input
                                type="hidden"
                                name="status"
                                value="disetujui"
                              />
                              <button
                                type="submit"
                                className="w-full rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-green-700"
                              >
                                Setujui
                              </button>
                            </FormKonfirmasi>

                            <FormKonfirmasi
                              action={ubahStatusPeminjaman}
                              pesan={`Tolak pengajuan peminjaman dari ${item.peminjam}?`}
                              className="space-y-2"
                            >
                              <input
                                type="hidden"
                                name="id"
                                value={item.id}
                              />
                              <input
                                type="hidden"
                                name="status"
                                value="ditolak"
                              />
                              <input
                                type="text"
                                name="alasan_tolak"
                                placeholder="Alasan penolakan"
                                required
                                minLength={3}
                                className="w-full rounded-lg border border-gray-300 px-2.5 py-2 text-xs outline-none focus:border-blue-500"
                              />
                              <button
                                type="submit"
                                className="w-full rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-red-700"
                              >
                                Tolak
                              </button>
                            </FormKonfirmasi>
                          </>
                        )}

                        <FormKonfirmasi
                          action={hapusPeminjaman}
                          pesan={`Yakin ingin menghapus pengajuan peminjaman dari ${item.peminjam}? Data yang dihapus tidak dapat dikembalikan.`}
                        >
                          <input
                            type="hidden"
                            name="id"
                            value={item.id}
                          />
                          <button
                            type="submit"
                            className="w-full rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                          >
                            Hapus
                          </button>
                        </FormKonfirmasi>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-4 py-12 text-center text-sm text-gray-500"
                    >
                      Tidak ada pengajuan peminjaman yang ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-4 py-3 text-xs text-gray-500">
            Menampilkan {peminjaman.length} dari {totalPeminjaman} pengajuan.
          </div>
        </div>
      </section>
    </div>
  );
}

export default function Admin(props: Props) {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
          Memuat data peminjaman...
        </div>
      }
    >
      <IsiAdmin {...props} />
    </Suspense>
  );
}
