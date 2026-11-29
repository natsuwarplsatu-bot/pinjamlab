
"use client";

import { useEffect, useState } from "react";

type Peminjaman = {
  id: number;
  ruang_id: number;
  peminjam: string;
  keperluan: string;
  tanggal: string;
  mulai: string;
  selesai: string;
  jumlah_orang: number;
  status: string;
  alasan_tolak: string | null;
  dibuat: string;
};

export default function HalamanCek() {
  const [id, setId] = useState("");
  const [nama, setNama] = useState("");
  const [data, setData] = useState<Peminjaman | null>(null);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  // Mengatur judul tab browser
  useEffect(() => {
    const judulSebelumnya = document.title;
    document.title = "Cek Status Peminjaman · PinjamLab";

    return () => {
      document.title = judulSebelumnya;
    };
  }, []);

  async function cekStatus(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setPesan("");
    setData(null);

    try {
      const params = new URLSearchParams({
        id,
        nama,
      });

      const response = await fetch(
        `/api/pinjam?${params.toString()}`
      );

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.pesan || "Data tidak ditemukan.");
      }

      setData(hasil);
    } catch (error) {
      setPesan(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }

  function formatTanggal(tanggal: string) {
    return new Date(tanggal + "T00:00:00").toLocaleDateString(
      "id-ID",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  }

  function formatStatus(status: string) {
    switch (status) {
      case "disetujui":
        return "Disetujui";
      case "ditolak":
        return "Ditolak";
      default:
        return "Menunggu Persetujuan";
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <main className="min-h-screen bg-white px-5 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-700">
            Informasi Pengajuan
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Cek Status Peminjaman
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Periksa perkembangan pengajuan peminjaman ruangan
            menggunakan ID peminjaman dan nama yang terdaftar.
          </p>
        </div>

        {/* Form Pencarian */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-5 py-5 sm:px-7">
            <h2 className="text-lg font-semibold text-gray-900">
              Cari Pengajuan
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Masukkan informasi sesuai data saat mengajukan peminjaman.
            </p>
          </div>

          <form
            onSubmit={cekStatus}
            className="space-y-5 px-5 py-6 sm:px-7"
          >
            <div>
              <label htmlFor="id" className={labelClass}>
                ID Peminjaman
              </label>

              <input
                id="id"
                type="number"
                min="1"
                value={id}
                onChange={(e) => setId(e.target.value)}
                required
                placeholder="Masukkan ID peminjaman"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="nama" className={labelClass}>
                Nama Peminjam
              </label>

              <input
                id="nama"
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
                placeholder="Masukkan nama sesuai pengajuan"
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Memeriksa Pengajuan..."
                : "Cek Status Peminjaman"}
            </button>
          </form>
        </section>

        {/* Pesan Error */}
        {pesan && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm leading-relaxed text-red-700"
          >
            {pesan}
          </div>
        )}

        {/* Hasil Pencarian */}
        {data && (
          <section className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white animate-[fadeIn_300ms_ease-out]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-5 sm:px-7">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Detail Peminjaman
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Informasi pengajuan nomor #{data.id}
                </p>
              </div>

              <span
                className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  data.status === "disetujui"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : data.status === "ditolak"
                    ? "border-red-200 bg-red-50 text-red-700"
                    : "border-yellow-200 bg-yellow-50 text-yellow-700"
                }`}
              >
                {formatStatus(data.status)}
              </span>
            </div>

            <div className="divide-y divide-gray-100 px-5 sm:px-7">
              {[
                ["ID Peminjaman", data.id],
                ["Nama Peminjam", data.peminjam],
                ["ID Ruangan", data.ruang_id],
                ["Keperluan", data.keperluan],
                ["Tanggal Peminjaman", formatTanggal(data.tanggal)],
                [
                  "Waktu Peminjaman",
                  `${data.mulai.slice(0, 5)} - ${data.selesai.slice(0, 5)}`,
                ],
                ["Jumlah Orang", `${data.jumlah_orang} orang`],
              ].map(([label, value]) => (
                <div
                  key={String(label)}
                  className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-5"
                >
                  <p className="text-sm text-gray-500">
                    {label}
                  </p>

                  <p className="break-words text-sm font-medium text-gray-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Alasan Penolakan */}
            {data.status === "ditolak" && data.alasan_tolak && (
              <div className="border-t border-red-100 bg-red-50/70 px-5 py-5 sm:px-7">
                <p className="text-sm font-semibold text-red-800">
                  Alasan Penolakan
                </p>

                <p className="mt-2 text-sm leading-relaxed text-red-700">
                  {data.alasan_tolak}
                </p>
              </div>
            )}

            {/* Status Menunggu */}
            {data.status === "menunggu" && (
              <div className="border-t border-yellow-100 bg-yellow-50/60 px-5 py-4 sm:px-7">
                <p className="text-sm leading-relaxed text-yellow-800">
                  Pengajuan kamu masih menunggu pemeriksaan dan persetujuan admin.
                </p>
              </div>
            )}

            {/* Status Disetujui */}
            {data.status === "disetujui" && (
              <div className="border-t border-green-100 bg-green-50/60 px-5 py-4 sm:px-7">
                <p className="text-sm leading-relaxed text-green-800">
                  Pengajuan peminjaman telah disetujui. Silakan gunakan ruangan sesuai jadwal yang ditentukan.
                </p>
              </div>
            )}
          </section>
        )}

        <p className="mt-6 text-center text-xs text-gray-400">
          PinjamLab · Sistem Informasi Peminjaman Ruangan
        </p>
      </div>
    </main>
  );
}
