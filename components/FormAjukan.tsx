
"use client";

import { useState } from "react";

type Ruang = {
  id: number;
  nama: string;
  kapasitas: number;
  aktif: boolean;
};

type Props = {
  daftarRuang: Ruang[];
};

export default function FormAjukanPinjam({ daftarRuang }: Props) {
  const [ruangId, setRuangId] = useState("");
  const [peminjam, setPeminjam] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [mulai, setMulai] = useState("");
  const [selesai, setSelesai] = useState("");
  const [jumlahOrang, setJumlahOrang] = useState("1");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function ajukanPeminjaman(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesan("");

    if (mulai >= selesai) {
      setPesan("Jam selesai harus setelah jam mulai.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/pinjam", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ruang_id: Number(ruangId),
          peminjam,
          keperluan,
          tanggal,
          mulai,
          selesai,
          jumlah_orang: Number(jumlahOrang),
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(hasil.pesan || "Pengajuan gagal.");
      }

      setPesan(
        `Pengajuan berhasil! ID Peminjaman kamu: ${hasil.id}. Simpan ID ini untuk mengecek status.`
      );

      setRuangId("");
      setPeminjam("");
      setKeperluan("");
      setTanggal("");
      setMulai("");
      setSelesai("");
      setJumlahOrang("1");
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

  return (
    <form
      onSubmit={ajukanPeminjaman}
      className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Pilih Ruangan
        </label>
        <select
          value={ruangId}
          onChange={(e) => setRuangId(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="">Pilih ruangan</option>
          {daftarRuang
            .filter((ruang) => ruang.aktif)
            .map((ruang) => (
              <option key={ruang.id} value={ruang.id}>
                {ruang.nama} - Kapasitas {ruang.kapasitas} orang
              </option>
            ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Nama Peminjam
        </label>
        <input
          type="text"
          value={peminjam}
          onChange={(e) => setPeminjam(e.target.value)}
          required
          placeholder="Masukkan nama lengkap"
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Keperluan
        </label>
        <textarea
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          required
          rows={3}
          placeholder="Tuliskan keperluan peminjaman"
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Tanggal Peminjaman
        </label>
        <input
          type="date"
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-medium text-slate-700">
            Jam Mulai
          </label>
          <input
            type="time"
            value={mulai}
            onChange={(e) => setMulai(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-slate-700">
            Jam Selesai
          </label>
          <input
            type="time"
            value={selesai}
            onChange={(e) => setSelesai(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Jumlah Orang
        </label>
        <input
          type="number"
          min="1"
          value={jumlahOrang}
          onChange={(e) => setJumlahOrang(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      {pesan && (
        <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
          {pesan}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Mengirim..." : "Ajukan Peminjaman"}
      </button>
    </form>
  );
}
