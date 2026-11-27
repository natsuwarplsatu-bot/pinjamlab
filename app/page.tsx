
import Link from "next/link";

export default function Beranda() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h1 className="text-4xl font-bold text-slate-900">
          Selamat Datang di PinjamLab
        </h1>

        <p className="mt-4 text-lg text-slate-600">
          Sistem Peminjaman Ruang dan Laboratorium Sekolah
        </p>

        <Link
          href="/ruang"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
        >
          Mulai Sekarang
        </Link>
      </section>
    </main>
  );
}
