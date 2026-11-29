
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

type JenisPesan = "berhasil" | "gagal" | "";

export default function FormAjukanPinjam({ daftarRuang }: Props) {
  const [ruangId, setRuangId] = useState("");
  const [peminjam, setPeminjam] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [mulai, setMulai] = useState("");
  const [selesai, setSelesai] = useState("");
  const [jumlahOrang, setJumlahOrang] = useState("1");

  const [pesan, setPesan] = useState("");
  const [jenisPesan, setJenisPesan] = useState<JenisPesan>("");
  const [loading, setLoading] = useState(false);

  async function ajukanPeminjaman(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setPesan("");
    setJenisPesan("");

    if (!ruangId) {
      setPesan("Silakan pilih ruangan terlebih dahulu.");
      setJenisPesan("gagal");
      return;
    }

    if (!mulai || !selesai) {
      setPesan("Jam mulai dan jam selesai wajib diisi.");
      setJenisPesan("gagal");
      return;
    }

    if (mulai >= selesai) {
      setPesan("Jam selesai harus setelah jam mulai.");
      setJenisPesan("gagal");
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
        setPesan(hasil.pesan || "Pengajuan gagal. Silakan coba kembali.");
        setJenisPesan("gagal");
        return;
      }

      setPesan(
        `Pengajuan berhasil! ID Peminjaman kamu: ${hasil.id}. Simpan ID ini untuk mengecek status.`
      );
      setJenisPesan("berhasil");

      setRuangId("");
      setPeminjam("");
      setKeperluan("");
      setTanggal("");
      setMulai("");
      setSelesai("");
      setJumlahOrang("1");
    } catch (error) {
      console.error("Gagal mengirim pengajuan:", error);

      setPesan(
        "Tidak dapat menghubungi server. Periksa koneksi dan coba kembali."
      );
      setJenisPesan("gagal");
    } finally {
      setLoading(false);
    }
  }

  const notifikasiClass =
    jenisPesan === "gagal"
      ? "border border-red-200 bg-red-50 text-red-700"
      : "border border-green-200 bg-green-50 text-green-700";

  return (
    <form
      onSubmit={ajukanPeminjaman}
      noValidate
      className="mt-8 space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-2 block font-medium text-slate-700">
          Pilih Ruangan
        </label>
        <select
          value={ruangId}
          onChange={(e) => {
            setRuangId(e.target.value);
            setPesan("");
            setJenisPesan("");
          }}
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
          step="1"
          value={jumlahOrang}
          onChange={(e) => setJumlahOrang(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      {/* Notifikasi berhasil atau gagal */}
      {pesan && (
        <div
          role={jenisPesan === "gagal" ? "alert" : "status"}
          className={`rounded-lg p-4 text-sm leading-relaxed ${notifikasiClass}`}
        >
          {jenisPesan === "gagal" && (
            <p className="mb-1 font-semibold">
              Pengajuan Belum Berhasil
            </p>
          )}

          {jenisPesan === "berhasil" && (
            <p className="mb-1 font-semibold">
              Pengajuan Berhasil
            </p>
          )}

          <p>{pesan}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Mengirim..." : "Ajukan Peminjaman"}
      </button>
    </form>
  );
}
