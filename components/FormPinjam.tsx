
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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesan("");

    if (mulai >= selesai) {
      setPesan("Jam selesai harus lebih besar dari jam mulai.");
      return;
    }

    if (jumlahOrang < 1) {
      setPesan("Jumlah orang minimal 1.");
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

    setPesan("Pengajuan peminjaman berhasil dikirim.");

    setPeminjam("");
    setKeperluan("");
    setTanggal("");
    setMulai("");
    setSelesai("");
    setJumlahOrang(1);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-5 rounded-xl border bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-bold text-slate-900">
        Form Peminjaman Ruang
      </h2>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Nama Peminjam
        </label>
        <input
          type="text"
          required
          value={peminjam}
          onChange={(e) => setPeminjam(e.target.value)}
          className="w-full rounded-lg border p-3"
          placeholder="Masukkan nama peminjam"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Keperluan
        </label>
        <textarea
          required
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          className="w-full rounded-lg border p-3"
          placeholder="Jelaskan keperluan peminjaman"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Tanggal Peminjaman
        </label>
        <input
          type="date"
          required
          min={new Date().toLocaleDateString("en-CA")}
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Jam Mulai
          </label>
          <input
            type="time"
            required
            value={mulai}
            onChange={(e) => setMulai(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Jam Selesai
          </label>
          <input
            type="time"
            required
            value={selesai}
            onChange={(e) => setSelesai(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Jumlah Orang
        </label>
        <input
          type="number"
          min="1"
          required
          value={jumlahOrang}
          onChange={(e) => setJumlahOrang(Number(e.target.value))}
          className="w-full rounded-lg border p-3"
        />
      </div>

      {pesan && (
        <p className="text-sm text-blue-700">
          {pesan}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Mengirim..." : "Ajukan Peminjaman"}
      </button>
    </form>
  );
}
