import { Suspense } from "react";
import { connection } from "next/server";
import { supabaseAdmin } from "@/lib/supabase_server";
import { pastikanAdmin } from "@/lib/sesi";
import FormKonfirmasi from "@/components/FormKonfirmasi";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s · AdminRuang",
  },
};

import {
  tambahRuang,
  ubahStatusRuang,
  hapusRuang,
} from "./action";


type Props = {
  searchParams: Promise<{
    info?: string;
    galat?: string;
  }>;
};

async function IsiHalamanRuang({ searchParams }: Props) {
  await connection();
  await pastikanAdmin();

  const { info, galat } = await searchParams;

  const { data: daftarRuang, error } = await supabaseAdmin
    .from("ruang")
    .select("id, nama, jenis, kapasitas, lokasi, aktif")
    .order("id", { ascending: false });

  const ruang = daftarRuang ?? [];
  const totalAktif = ruang.filter((item) => item.aktif).length;
  const totalNonaktif = ruang.length - totalAktif;

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <main className="min-h-screen bg-white">
      <div className="mb-8">
        <p className="mb-2 text-sm font-medium text-blue-700">
          Pengelolaan Data
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Kelola Ruangan
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Tambahkan ruangan baru dan atur ketersediaannya untuk peminjaman.
        </p>
      </div>

      {/* Notifikasi */}
      {info && (
        <div
          role="status"
          className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          {info}
        </div>
      )}

      {galat && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {galat}
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          Gagal mengambil data ruangan.
        </div>
      )}

      {/* Ringkasan */}
      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Total Ruangan</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {ruang.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Ruangan Aktif</p>
          <p className="mt-2 text-3xl font-bold text-green-700">
            {totalAktif}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Ruangan Nonaktif</p>
          <p className="mt-2 text-3xl font-bold text-gray-500">
            {totalNonaktif}
          </p>
        </div>
      </div>

      {/* Form Tambah Ruang */}
      <section className="mb-8 overflow-hidden rounded-xl border border-gray-200">
        <div className="border-b border-gray-200 px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-gray-900">
            Tambah Ruangan
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Isi informasi ruangan yang akan ditambahkan.
          </p>
        </div>

        <form action={tambahRuang} className="space-y-5 p-5 sm:p-6">
          <div>
            <label htmlFor="nama" className={labelClass}>
              Nama Ruangan
            </label>
            <input
              id="nama"
              name="nama"
              type="text"
              required
              maxLength={100}
              placeholder="Contoh: Laboratorium Komputer 1"
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="jenis" className={labelClass}>
                Jenis Ruangan
              </label>
              <select
                id="jenis"
                name="jenis"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Pilih jenis ruangan
                </option>
                <option value="lab">Laboratorium</option>
                <option value="kelas">Kelas</option>
                <option value="aula">Aula</option>
              </select>
            </div>

            <div>
              <label htmlFor="kapasitas" className={labelClass}>
                Kapasitas Orang
              </label>
              <input
                id="kapasitas"
                name="kapasitas"
                type="number"
                min="1"
                required
                placeholder="Contoh: 30"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="lokasi" className={labelClass}>
              Lokasi Ruangan
            </label>
            <input
              id="lokasi"
              name="lokasi"
              type="text"
              required
              maxLength={150}
              placeholder="Contoh: Gedung A, Lantai 2"
              className={inputClass}
            />
          </div>

          <div className="border-t border-gray-100 pt-5">
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99] sm:w-auto"
            >
              Tambah Ruangan
            </button>
          </div>
        </form>
      </section>

      {/* Daftar Ruang */}
      <section className="overflow-hidden rounded-xl border border-gray-200">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-semibold text-gray-900">
              Daftar Ruangan
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Kelola status dan data ruangan.
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {ruang.length} ruangan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4">No.</th>
                <th className="px-5 py-4">Nama Ruangan</th>
                <th className="px-5 py-4">Jenis</th>
                <th className="px-5 py-4">Kapasitas</th>
                <th className="px-5 py-4">Lokasi</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {ruang.length > 0 ? (
                ruang.map((item, index) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    <td className="px-5 py-4 font-medium text-gray-900">
                      {item.nama}
                    </td>

                    <td className="px-5 py-4 capitalize text-gray-600">
                      {item.jenis === "lab"
                        ? "Laboratorium"
                        : item.jenis}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.kapasitas} orang
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.lokasi}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                          item.aktif
                            ? "border-green-200 bg-green-50 text-green-700"
                            : "border-gray-200 bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.aktif ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <FormKonfirmasi
                          action={ubahStatusRuang}
                          pesan={
                            item.aktif
                              ? `Yakin ingin menonaktifkan ruangan "${item.nama}"? Ruangan tidak akan tersedia untuk pengajuan baru.`
                              : `Yakin ingin mengaktifkan kembali ruangan "${item.nama}"?`
                          }
                          className="inline"
                        >
                          <input
                            type="hidden"
                            name="id"
                            value={item.id}
                          />
                          <input
                            type="hidden"
                            name="aktif"
                            value={item.aktif ? "false" : "true"}
                          />
                          <button
                            type="submit"
                            className={`whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-medium transition ${
                              item.aktif
                                ? "border-gray-300 text-gray-700 hover:bg-gray-100"
                                : "border-green-200 text-green-700 hover:bg-green-50"
                            }`}
                          >
                            {item.aktif ? "Nonaktifkan" : "Aktifkan"}
                          </button>
                        </FormKonfirmasi>

                        <FormKonfirmasi
                          action={hapusRuang}
                          pesan={`Yakin ingin menghapus ruangan "${item.nama}"? Tindakan ini tidak dapat dibatalkan.`}
                          className="inline"
                        >
                          <input
                            type="hidden"
                            name="id"
                            value={item.id}
                          />
                          <button
                            type="submit"
                            className="whitespace-nowrap rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                          >
                            Hapus
                          </button>
                        </FormKonfirmasi>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-14 text-center"
                  >
                    <p className="font-medium text-gray-700">
                      Belum ada data ruangan
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Tambahkan ruangan melalui formulir di atas.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-3">
          <p className="text-xs text-gray-500">
            Data ruangan PinjamLab.
          </p>
        </div>
      </section>
    </main>
  );
}

export default function HalamanAdminRuang({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <main className="bg-white py-10">
          <p className="text-sm text-gray-500">
            Memuat data ruangan...
          </p>
        </main>
      }
    >
      <IsiHalamanRuang searchParams={searchParams} />
    </Suspense>
  );
}