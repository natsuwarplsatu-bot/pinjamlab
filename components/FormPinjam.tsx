"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Props = {
  ruangId: number;
};

export default function FormPinjam({ ruangId }: Props) {
  const [peminjam, setPeminjam] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [mulai, setMulai] = useState("");
  const [selesai, setSelesai] = useState("");
  const [jumlahOrang, setJumlahOrang] = useState(1);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [berhasil, setBerhasil] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesan("");
    setBerhasil(false);

    if (mulai >= selesai) {
      setPesan("Jam selesai harus lebih besar dari jam mulai.");
      return;
    }

    if (jumlahOrang < 1) {
      setPesan("Jumlah orang minimal 1.");
      return;
    }

    if (!peminjam.trim() || !keperluan.trim()) {
      setPesan("Nama peminjam dan keperluan wajib diisi.");
      return;
    }

    setLoading(true);

    const { error } = await supabase
      .from("peminjaman")
      .insert({
        ruang_id: ruangId,
        peminjam: peminjam.trim(),
        keperluan: keperluan.trim(),
        tanggal,
        mulai,
        selesai,
        jumlah_orang: jumlahOrang,
      });

    setLoading(false);

    if (error) {
      setPesan("Pengajuan gagal disimpan: " + error.message);
      return;
    }

    setBerhasil(true);
    setPesan("Pengajuan peminjaman berhasil dikirim. Silakan tunggu persetujuan admin.");

    setPeminjam("");
    setKeperluan("");
    setTanggal("");
    setMulai("");
    setSelesai("");
    setJumlahOrang(1);
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white"
    >
      {/* Header Form */}
      <div className="border-b border-gray-200 px-5 py-5 sm:px-7">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">
          Form Peminjaman Ruang
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
          Lengkapi informasi berikut untuk mengajukan peminjaman ruangan.
        </p>
      </div>

      <div className="space-y-6 px-5 py-6 sm:px-7 sm:py-7">
        {/* Identitas Peminjam */}
        <div>
          <label htmlFor="peminjam" className={labelClass}>
            Nama Peminjam <span className="text-red-500">*</span>
          </label>
          <input
            id="peminjam"
            type="text"
            required
            maxLength={100}
            value={peminjam}
            onChange={(e) => setPeminjam(e.target.value)}
            className={inputClass}
            placeholder="Masukkan nama lengkap"
          />
        </div>

        {/* Keperluan */}
        <div>
          <label htmlFor="keperluan" className={labelClass}>
            Keperluan Peminjaman <span className="text-red-500">*</span>
          </label>
          <textarea
            id="keperluan"
            required
            maxLength={1000}
            rows={4}
            value={keperluan}
            onChange={(e) => setKeperluan(e.target.value)}
            className={`${inputClass} resize-y`}
            placeholder="Jelaskan tujuan atau kegiatan peminjaman ruangan"
          />
          <p className="mt-1.5 text-right text-xs text-gray-400">
            {keperluan.length}/1000 karakter
          </p>
        </div>

        {/* Tanggal */}
        <div>
          <label htmlFor="tanggal" className={labelClass}>
            Tanggal Peminjaman <span className="text-red-500">*</span>
          </label>
          <input
            id="tanggal"
            type="date"
            required
            min={new Date().toLocaleDateString("en-CA")}
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Waktu */}
        <div>
          <p className="mb-3 text-sm font-medium text-gray-700">
            Waktu Peminjaman <span className="text-red-500">*</span>
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="mulai" className="mb-2 block text-xs text-gray-500">
                Jam Mulai
              </label>
              <input
                id="mulai"
                type="time"
                required
                value={mulai}
                onChange={(e) => setMulai(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="selesai" className="mb-2 block text-xs text-gray-500">
                Jam Selesai
              </label>
              <input
                id="selesai"
                type="time"
                required
                min={mulai || undefined}
                value={selesai}
                onChange={(e) => setSelesai(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
          <p className="mt-2 text-xs text-gray-400">
            Pastikan jam selesai lebih besar dari jam mulai.
          </p>
        </div>

        {/* Jumlah Orang */}
        <div>
          <label htmlFor="jumlahOrang" className={labelClass}>
            Jumlah Orang <span className="text-red-500">*</span>
          </label>
          <input
            id="jumlahOrang"
            type="number"
            min="1"
            max="1000"
            required
            value={jumlahOrang}
            onChange={(e) => setJumlahOrang(Number(e.target.value))}
            className={inputClass}
          />
          <p className="mt-1.5 text-xs text-gray-400">
            Masukkan jumlah orang yang akan menggunakan ruangan.
          </p>
        </div>

        {/* Notifikasi */}
        {pesan && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${
              berhasil
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {pesan}
          </div>
        )}

        {/* Tombol Submit */}
        <div className="border-t border-gray-100 pt-5">
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Mengirim Pengajuan..." : "Ajukan Peminjaman"}
          </button>

          <p className="mt-3 text-center text-xs leading-relaxed text-gray-400">
            Pengajuan akan diperiksa dan menunggu persetujuan admin.
          </p>
        </div>
      </div>
    </form>
  );
}