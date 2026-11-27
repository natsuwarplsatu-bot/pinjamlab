
"use client";

import { useState } from "react";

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

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Cek Status Peminjaman
        </h1>

        <p className="mt-2 text-slate-600">
          Masukkan ID peminjaman dan nama untuk melihat status pengajuan.
        </p>

        <form
          onSubmit={cekStatus}
          className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-2 block font-medium text-slate-700">
              ID Peminjaman
            </label>
            <input
              type="number"
              min="1"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
              placeholder="Masukkan ID peminjaman"
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-slate-700">
              Nama Peminjam
            </label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
              placeholder="Masukkan nama sesuai pengajuan"
              className="w-full rounded-lg border border-slate-300 p-3"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Memeriksa..." : "Cek Status"}
          </button>
        </form>

        {pesan && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">
            {pesan}
          </div>
        )}

        {data && (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-slate-900">
                Detail Peminjaman
              </h2>

              <span
                className={`rounded-full px-3 py-1 text-sm font-semibold ${
                  data.status === "disetujui"
                    ? "bg-green-100 text-green-700"
                    : data.status === "ditolak"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {data.status}
              </span>
            </div>

            <div className="mt-6 space-y-4 text-slate-600">
              <p>
                <strong className="text-slate-900">
                  ID Peminjaman:
                </strong>{" "}
                {data.id}
              </p>

              <p>
                <strong className="text-slate-900">
                  Nama Peminjam:
                </strong>{" "}
                {data.peminjam}
              </p>

              <p>
                <strong className="text-slate-900">
                  ID Ruangan:
                </strong>{" "}
                {data.ruang_id}
              </p>

              <p>
                <strong className="text-slate-900">
                  Keperluan:
                </strong>{" "}
                {data.keperluan}
              </p>

              <p>
                <strong className="text-slate-900">
                  Tanggal:
                </strong>{" "}
                {formatTanggal(data.tanggal)}
              </p>

              <p>
                <strong className="text-slate-900">
                  Jam:
                </strong>{" "}
                {data.mulai.slice(0, 5)} - {data.selesai.slice(0, 5)}
              </p>

              <p>
                <strong className="text-slate-900">
                  Jumlah Orang:
                </strong>{" "}
                {data.jumlah_orang} orang
              </p>

              {data.status === "ditolak" && data.alasan_tolak && (
                <div className="rounded-lg bg-red-50 p-4 text-red-700">
                  <strong>Alasan Penolakan:</strong>
                  <p className="mt-1">{data.alasan_tolak}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
