
"use client";

import { useState } from "react";

type Ruang = {
  id: number;
  nama: string;
  jenis: string;
  kapasitas: number;
  aktif: boolean;
};

type Props = {
  daftarRuang: Ruang[];
  ruangIdAwal?: number;
};

type Errors = {
  ruangId?: string;
  peminjam?: string;
  keperluan?: string;
  tanggal?: string;
  mulai?: string;
  selesai?: string;
  jumlahOrang?: string;
  umum?: string;
};

function ErrorText({ children }: { children?: string }) {
  if (!children) return null;

  return (
    <p role="alert" className="mt-1.5 text-xs leading-relaxed text-red-600">
      {children}
    </p>
  );
}

function tanggalJakarta(): string {
  const bagian = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const nilai = (tipe: string) =>
    bagian.find((item) => item.type === tipe)?.value ?? "";

  return `${nilai("year")}-${nilai("month")}-${nilai("day")}`;
}

function tambahHari(tanggal: string, jumlah: number): string {
  const [tahun, bulan, hari] = tanggal.split("-").map(Number);
  const hasil = new Date(Date.UTC(tahun, bulan - 1, hari + jumlah));

  return [
    hasil.getUTCFullYear(),
    String(hasil.getUTCMonth() + 1).padStart(2, "0"),
    String(hasil.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

function akhirPekan(tanggal: string): boolean {
  const [tahun, bulan, hari] = tanggal.split("-").map(Number);

  const hariMinggu = new Date(
    Date.UTC(tahun, bulan - 1, hari)
  ).getUTCDay();

  return hariMinggu === 0 || hariMinggu === 6;
}

function menitDariJam(jam: string): number {
  const [jamAngka, menit] = jam.split(":").map(Number);
  return jamAngka * 60 + menit;
}

export default function FormPinjam({
  daftarRuang,
  ruangIdAwal = 0,
}: Props) {
  // Hanya ruang aktif yang dapat dipilih
  const ruangAktif = daftarRuang.filter((ruang) => ruang.aktif);

  // Pilih otomatis ruang dari URL jika masih aktif
  const [ruangId, setRuangId] = useState(() => {
    const tersedia = ruangAktif.some(
      (ruang) => ruang.id === ruangIdAwal
    );

    return tersedia ? String(ruangIdAwal) : "";
  });

  const [peminjam, setPeminjam] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [mulai, setMulai] = useState("");
  const [selesai, setSelesai] = useState("");
  const [jumlahOrang, setJumlahOrang] = useState("1");

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [berhasil, setBerhasil] = useState(false);
  const [pesanBerhasil, setPesanBerhasil] = useState("");
  const [idPengajuan, setIdPengajuan] = useState<number | null>(null);

  const hariIni = tanggalJakarta();
  const batasTanggal = tambahHari(hariIni, 60);

  const ruangTerpilih = ruangAktif.find(
    (ruang) => ruang.id === Number(ruangId)
  );

  function ubahError(field: keyof Errors) {
    setErrors((prev) => {
      const baru = { ...prev };
      delete baru[field];
      delete baru.umum;
      return baru;
    });

    setBerhasil(false);
  }

  function validasi(): boolean {
    const baru: Errors = {};

    const namaBersih = peminjam.trim();
    const keperluanBersih = keperluan.trim();

    if (
      !ruangId ||
      !ruangTerpilih
    ) {
      baru.ruangId = "Silakan pilih ruangan yang tersedia.";
    }

    if (namaBersih.length < 3 || namaBersih.length > 40) {
      baru.peminjam =
        "Nama peminjam harus terdiri dari 3 sampai 40 karakter.";
    }

    if (
      keperluanBersih.length < 5 ||
      keperluanBersih.length > 120
    ) {
      baru.keperluan =
        "Keperluan harus terdiri dari 5 sampai 120 karakter.";
    }

    if (!tanggal) {
      baru.tanggal = "Silakan pilih tanggal peminjaman.";
    } else if (tanggal < hariIni) {
      baru.tanggal =
        "Tanggal peminjaman tidak boleh berada di masa lalu.";
    } else if (tanggal > batasTanggal) {
      baru.tanggal = "Peminjaman maksimal 60 hari ke depan.";
    } else if (akhirPekan(tanggal)) {
      baru.tanggal =
        "Peminjaman hanya dapat dilakukan Senin sampai Jumat.";
    }

    if (!mulai) {
      baru.mulai = "Jam mulai wajib diisi.";
    } else if (mulai < "07:00" || mulai >= "17:00") {
      baru.mulai =
        "Jam mulai harus antara 07.00 sampai sebelum 17.00.";
    }

    if (!selesai) {
      baru.selesai = "Jam selesai wajib diisi.";
    } else if (selesai > "17:00" || selesai <= "07:00") {
      baru.selesai =
        "Jam selesai harus antara setelah 07.00 sampai 17.00.";
    } else if (mulai && selesai <= mulai) {
      baru.selesai = "Jam selesai harus setelah jam mulai.";
    } else if (
      mulai &&
      selesai &&
      menitDariJam(selesai) - menitDariJam(mulai) > 180
    ) {
      baru.selesai = "Durasi peminjaman maksimal 3 jam.";
    }

    const jumlah = Number(jumlahOrang);

    if (!Number.isInteger(jumlah) || jumlah < 1) {
      baru.jumlahOrang =
        "Jumlah orang minimal 1 dan harus berupa bilangan bulat.";
    } else if (
      ruangTerpilih &&
      jumlah > ruangTerpilih.kapasitas
    ) {
      baru.jumlahOrang =
        `Jumlah orang tidak boleh melebihi kapasitas ruang (${ruangTerpilih.kapasitas} orang).`;
    }

    setErrors(baru);
    return Object.keys(baru).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setBerhasil(false);
    setPesanBerhasil("");
    setIdPengajuan(null);

    if (!validasi()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/pinjam", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ruang_id: Number(ruangId),
          peminjam: peminjam.trim(),
          keperluan: keperluan.trim(),
          tanggal,
          mulai,
          selesai,
          jumlah_orang: Number(jumlahOrang),
        }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        const pesan = hasil.pesan || "Pengajuan gagal disimpan.";

        if (/ruang|ruangan/i.test(pesan)) {
          setErrors({ ruangId: pesan });
        } else if (/bentrok|bertabrakan|jadwal|sudah digunakan/i.test(pesan)) {
          setErrors({ umum: pesan });
        } else if (/tanggal|hari|60 hari/i.test(pesan)) {
          setErrors({ tanggal: pesan });
        } else if (/jam mulai/i.test(pesan)) {
          setErrors({ mulai: pesan });
        } else if (
          /jam selesai|durasi|jam peminjaman|jam operasional/i.test(pesan)
        ) {
          setErrors({ selesai: pesan });
        } else if (/kapasitas|jumlah orang/i.test(pesan)) {
          setErrors({ jumlahOrang: pesan });
        } else if (/nama peminjam/i.test(pesan)) {
          setErrors({ peminjam: pesan });
        } else if (/keperluan/i.test(pesan)) {
          setErrors({ keperluan: pesan });
        } else {
          setErrors({ umum: pesan });
        }

        return;
      }

      setBerhasil(true);
      setPesanBerhasil(
        hasil.pesan || "Pengajuan peminjaman berhasil dikirim."
      );
      setIdPengajuan(hasil.id);

      setPeminjam("");
      setKeperluan("");
      setTanggal("");
      setMulai("");
      setSelesai("");
      setJumlahOrang("1");
      setErrors({});
    } catch (error) {
      console.error("Gagal mengirim pengajuan:", error);

      setErrors({
        umum:
          "Tidak dapat menghubungi server. Periksa koneksi dan coba kembali.",
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass = (error?: string) =>
    `w-full rounded-lg border ${
      error
        ? "border-red-500 focus:border-red-500 focus:ring-red-100"
        : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
    } bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-400 focus:ring-2`;

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white"
    >
      <div className="border-b border-gray-200 px-5 py-5 sm:px-7">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">
          Form Peminjaman Ruang
        </h2>

        <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
          Lengkapi informasi berikut untuk mengajukan peminjaman ruangan.
        </p>
      </div>

      <div className="space-y-6 px-5 py-6 sm:px-7 sm:py-7">

        {/* Pilih Ruangan */}
        <div>
          <label htmlFor="ruangId" className={labelClass}>
            Pilih Ruangan <span className="text-red-500">*</span>
          </label>

          <select
            id="ruangId"
            value={ruangId}
            onChange={(e) => {
              setRuangId(e.target.value);
              ubahError("ruangId");
              setErrors((prev) => ({
                ...prev,
                ruangId: undefined,
                jumlahOrang: undefined,
                umum: undefined,
              }));
            }}
            className={inputClass(errors.ruangId)}
          >
            <option value="">-- Pilih Ruangan --</option>

            {ruangAktif.map((ruang) => (
              <option key={ruang.id} value={ruang.id}>
                {ruang.nama} - {ruang.jenis} ({ruang.kapasitas} orang)
              </option>
            ))}
          </select>

          <ErrorText>{errors.ruangId}</ErrorText>

          {ruangTerpilih && (
            <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50/50 px-4 py-3">
              <p className="text-xs font-medium text-blue-700">
                Ruangan dipilih
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {ruangTerpilih.nama}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Lokasi: {ruangTerpilih.jenis} · Kapasitas:{" "}
                {ruangTerpilih.kapasitas} orang
              </p>
            </div>
          )}

          {ruangAktif.length === 0 && (
            <p className="mt-2 text-xs text-red-600">
              Belum ada ruangan aktif yang dapat dipinjam.
            </p>
          )}
        </div>

        {/* Nama Peminjam */}
        <div>
          <label htmlFor="peminjam" className={labelClass}>
            Nama Peminjam <span className="text-red-500">*</span>
          </label>

          <input
            id="peminjam"
            type="text"
            minLength={3}
            maxLength={40}
            value={peminjam}
            onChange={(e) => {
              setPeminjam(e.target.value);
              ubahError("peminjam");
            }}
            className={inputClass(errors.peminjam)}
            placeholder="Masukkan nama lengkap"
          />

          <ErrorText>{errors.peminjam}</ErrorText>
        </div>

        {/* Keperluan */}
        <div>
          <label htmlFor="keperluan" className={labelClass}>
            Keperluan Peminjaman <span className="text-red-500">*</span>
          </label>

          <textarea
            id="keperluan"
            minLength={5}
            maxLength={120}
            rows={4}
            value={keperluan}
            onChange={(e) => {
              setKeperluan(e.target.value);
              ubahError("keperluan");
            }}
            className={`${inputClass(errors.keperluan)} resize-y`}
            placeholder="Jelaskan tujuan atau kegiatan peminjaman ruangan"
          />

          <ErrorText>{errors.keperluan}</ErrorText>

          <p className="mt-1.5 text-right text-xs text-gray-400">
            {keperluan.length}/120 karakter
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
            min={hariIni}
            max={batasTanggal}
            value={tanggal}
            onChange={(e) => {
              setTanggal(e.target.value);
              ubahError("tanggal");
            }}
            className={inputClass(errors.tanggal)}
          />

          <ErrorText>{errors.tanggal}</ErrorText>

          <p className="mt-2 text-xs text-gray-400">
            Peminjaman hanya Senin–Jumat, mulai hari ini hingga 60 hari ke depan.
          </p>
        </div>

        {/* Waktu */}
        <div>
          <p className="mb-3 text-sm font-medium text-gray-700">
            Waktu Peminjaman <span className="text-red-500">*</span>
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="mulai"
                className="mb-2 block text-xs text-gray-500"
              >
                Jam Mulai
              </label>

              <input
                id="mulai"
                type="time"
                min="07:00"
                max="16:59"
                value={mulai}
                onChange={(e) => {
                  setMulai(e.target.value);
                  ubahError("mulai");
                  if (selesai) ubahError("selesai");
                }}
                className={inputClass(errors.mulai)}
              />

              <ErrorText>{errors.mulai}</ErrorText>
            </div>

            <div>
              <label
                htmlFor="selesai"
                className="mb-2 block text-xs text-gray-500"
              >
                Jam Selesai
              </label>

              <input
                id="selesai"
                type="time"
                min="07:01"
                max="17:00"
                value={selesai}
                onChange={(e) => {
                  setSelesai(e.target.value);
                  ubahError("selesai");
                }}
                className={inputClass(errors.selesai)}
              />

              <ErrorText>{errors.selesai}</ErrorText>
            </div>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            Jam operasional 07.00–17.00 dengan durasi maksimal 3 jam.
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
            max={ruangTerpilih?.kapasitas}
            step="1"
            value={jumlahOrang}
            onChange={(e) => {
              setJumlahOrang(e.target.value);
              ubahError("jumlahOrang");
            }}
            className={inputClass(errors.jumlahOrang)}
          />

          <ErrorText>{errors.jumlahOrang}</ErrorText>

          {ruangTerpilih && (
            <p className="mt-1.5 text-xs text-gray-400">
              Kapasitas maksimal ruangan ini {ruangTerpilih.kapasitas} orang.
            </p>
          )}
        </div>

        {/* Notifikasi Gagal */}
        {errors.umum && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-700"
          >
            <p className="font-medium">Pengajuan belum berhasil</p>
            <p className="mt-1">{errors.umum}</p>
          </div>
        )}

        {/* Notifikasi Berhasil */}
        {berhasil && (
          <div
            role="status"
            className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-relaxed text-green-700"
          >
            <p className="font-medium">Pengajuan berhasil</p>
            <p className="mt-1">{pesanBerhasil}</p>

            {idPengajuan !== null && (
              <p className="mt-2 font-semibold">
                ID Pengajuan: #{idPengajuan}
              </p>
            )}
          </div>
        )}

        {/* Tombol Submit */}
        <div className="border-t border-gray-100 pt-5">
          <button
            type="submit"
            disabled={loading || ruangAktif.length === 0}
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
