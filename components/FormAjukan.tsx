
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

  const ruangDipilih = daftarRuang.find(
    (ruang) => String(ruang.id) === ruangId
  );

  async function ajukanPeminjaman(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setPesan("");
    setJenisPesan("");

    // Validasi ruangan
    if (!ruangId) {
      setPesan("Silakan pilih ruangan terlebih dahulu.");
      setJenisPesan("gagal");
      return;
    }

    if (!ruangDipilih || !ruangDipilih.aktif) {
      setPesan("Ruangan yang dipilih tidak tersedia.");
      setJenisPesan("gagal");
      return;
    }

    // Validasi nama peminjam
    const namaBersih = peminjam.trim();

    if (namaBersih.length < 3 || namaBersih.length > 40) {
      setPesan(
        "Nama peminjam harus terdiri dari 3 sampai 40 karakter."
      );
      setJenisPesan("gagal");
      return;
    }

    // Validasi keperluan
    const keperluanBersih = keperluan.trim();

    if (
      keperluanBersih.length < 5 ||
      keperluanBersih.length > 120
    ) {
      setPesan(
        "Keperluan harus terdiri dari 5 sampai 120 karakter."
      );
      setJenisPesan("gagal");
      return;
    }

    // Validasi tanggal dan jam
    if (!tanggal) {
      setPesan("Tanggal peminjaman wajib diisi.");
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

    // Validasi jumlah orang
    const jumlah = Number(jumlahOrang);

    if (!Number.isInteger(jumlah) || jumlah < 1) {
      setPesan("Jumlah orang minimal 1 dan harus berupa bilangan bulat.");
      setJenisPesan("gagal");
      return;
    }

    if (jumlah > ruangDipilih.kapasitas) {
      setPesan(
        `Jumlah orang melebihi kapasitas ruangan. Kapasitas ${ruangDipilih.nama} adalah ${ruangDipilih.kapasitas} orang.`
      );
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
          peminjam: namaBersih,
          keperluan: keperluanBersih,
          tanggal,
          mulai,
          selesai,
          jumlah_orang: jumlah,
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        setPesan(
          hasil.pesan || "Pengajuan gagal. Silakan coba kembali."
        );
        setJenisPesan("gagal");
        return;
      }

      setPesan(
        `Pengajuan berhasil! ID Peminjaman kamu: ${hasil.id}. Simpan ID ini untuk mengecek status.`
      );
      setJenisPesan("berhasil");

      // Kosongkan formulir hanya jika berhasil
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
      {/* Pilih Ruangan */}
      <div>
        <label
          htmlFor="ruang_id"
          className="mb-2 block font-medium text-slate-700"
        >
          Pilih Ruangan
        </label>

        <select
          id="ruang_id"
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

      {/* Nama Peminjam */}
      <div>
        <label
          htmlFor="peminjam"
          className="mb-2 block font-medium text-slate-700"
        >
          Nama Peminjam
        </label>

        <input
          id="peminjam"
          type="text"
          value={peminjam}
          onChange={(e) => setPeminjam(e.target.value)}
          required
          minLength={3}
          maxLength={40}
          placeholder="Masukkan nama lengkap"
          className="w-full rounded-lg border border-slate-300 p-3"
        />

        <p className="mt-1 text-xs text-slate-400">
          Nama harus terdiri dari 3–40 karakter.
        </p>
      </div>

      {/* Keperluan */}
      <div>
        <label
          htmlFor="keperluan"
          className="mb-2 block font-medium text-slate-700"
        >
          Keperluan
        </label>

        <textarea
          id="keperluan"
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          required
          minLength={5}
          maxLength={120}
          rows={3}
          placeholder="Tuliskan keperluan peminjaman"
          className="w-full rounded-lg border border-slate-300 p-3"
        />

        <p className="mt-1 text-xs text-slate-400">
          Keperluan harus terdiri dari 5–120 karakter.
          {" "}
          {keperluan.length}/120
        </p>
      </div>

      {/* Tanggal */}
      <div>
        <label
          htmlFor="tanggal"
          className="mb-2 block font-medium text-slate-700"
        >
          Tanggal Peminjaman
        </label>

        <input
          id="tanggal"
          type="date"
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
        />

        <p className="mt-1 text-xs text-slate-400">
          Peminjaman hanya tersedia Senin–Jumat, maksimal 60 hari ke depan.
        </p>
      </div>

      {/* Jam */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="mulai"
            className="mb-2 block font-medium text-slate-700"
          >
            Jam Mulai
          </label>

          <input
            id="mulai"
            type="time"
            value={mulai}
            onChange={(e) => setMulai(e.target.value)}
            required
            min="07:00"
            max="17:00"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>

        <div>
          <label
            htmlFor="selesai"
            className="mb-2 block font-medium text-slate-700"
          >
            Jam Selesai
          </label>

          <input
            id="selesai"
            type="time"
            value={selesai}
            onChange={(e) => setSelesai(e.target.value)}
            required
            min="07:00"
            max="17:00"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>
      </div>

      <p className="-mt-3 text-xs text-slate-400">
        Jam operasional 07.00–17.00 dengan durasi maksimal 3 jam.
      </p>

      {/* Jumlah Orang */}
      <div>
        <label
          htmlFor="jumlah_orang"
          className="mb-2 block font-medium text-slate-700"
        >
          Jumlah Orang
        </label>

        <input
          id="jumlah_orang"
          type="number"
          min="1"
          max={ruangDipilih?.kapasitas}
          step="1"
          value={jumlahOrang}
          onChange={(e) => setJumlahOrang(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
        />

        {ruangDipilih && (
          <p className="mt-1 text-xs text-slate-400">
            Kapasitas maksimal ruangan: {ruangDipilih.kapasitas} orang.
          </p>
        )}
      </div>

      {/* Notifikasi */}
      {pesan && (
        <div
          role={jenisPesan === "gagal" ? "alert" : "status"}
          aria-live="polite"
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

      {/* Tombol */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Mengirim..." : "Ajukan Peminjaman"}
      </button>
    </form>
  );
}
