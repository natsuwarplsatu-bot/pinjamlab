
import Link from "next/link";

const fitur = [
  {
    nomor: "01",
    judul: "Informasi Ruangan",
    deskripsi:
      "Temukan ruang kelas, laboratorium, dan aula beserta informasi lokasi dan kapasitasnya.",
  },
  {
    nomor: "02",
    judul: "Pengajuan Peminjaman",
    deskripsi:
      "Ajukan peminjaman ruangan dengan mengisi informasi kebutuhan dan jadwal penggunaan.",
  },
  {
    nomor: "03",
    judul: "Cek Status Peminjaman",
    deskripsi:
      "Pantau perkembangan pengajuan untuk mengetahui status permohonan peminjaman.",
  },
];

const langkah = [
  {
    nomor: "01",
    judul: "Pilih Ruangan",
    deskripsi:
      "Cari ruangan yang sesuai dengan kebutuhan dan kapasitas yang diperlukan.",
  },
  {
    nomor: "02",
    judul: "Isi Pengajuan",
    deskripsi:
      "Lengkapi formulir peminjaman dengan data dan jadwal penggunaan ruangan.",
  },
  {
    nomor: "03",
    judul: "Pantau Status",
    deskripsi:
      "Periksa perkembangan pengajuan melalui halaman cek peminjaman.",
  },
];

export default function Beranda() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-gray-900">

      {/* HERO SECTION */}
      <section className="overflow-hidden bg-gray-50">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:gap-12 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-24 xl:py-28">

          {/* Hero Text */}
          <div className="min-w-0">
            <span className="inline-block rounded-md border border-blue-100 bg-blue-50 px-3 py-2 text-[10px] font-semibold tracking-wider text-blue-700 sm:text-xs">
              SISTEM INFORMASI SEKOLAH
            </span>

            <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:mt-7 sm:text-4xl md:text-5xl xl:text-6xl">
              Pengelolaan Ruangan Sekolah
              <span className="mt-2 block text-blue-600">
                Lebih Mudah dan Teratur.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:mt-6 sm:text-base sm:leading-8">
              PinjamLab membantu proses pencarian ruangan,
              pengajuan peminjaman, hingga pemantauan status
              peminjaman dalam satu sistem yang praktis dan
              terorganisir.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
              <Link
                href="/ruang"
                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:w-auto sm:px-7"
              >
                Jelajahi Ruangan →
              </Link>

              <Link
                href="/cek"
                className="inline-flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-blue-300 hover:text-blue-700 sm:w-auto sm:px-7"
              >
                Cek Status Peminjaman
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t border-gray-200 pt-5 text-xs text-gray-500 sm:mt-10 sm:gap-x-8 sm:pt-6 sm:text-sm">
              <span>Informasi Ruangan</span>
              <span>Pengajuan Online</span>
              <span>Pemantauan Status</span>
            </div>
          </div>

          {/* Panel Informasi */}
          <div className="relative min-w-0">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/60 sm:p-7 lg:p-8">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    PINJAMLAB
                  </p>

                  <h2 className="mt-2 text-lg font-bold text-gray-900 sm:text-xl">
                    Layanan Peminjaman
                  </h2>
                </div>

                <span className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  Online
                </span>
              </div>

              <div className="mt-5 space-y-4 sm:mt-6">

                {/* Daftar Ruangan */}
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 sm:p-5">
                  <p className="text-sm font-medium text-gray-500">
                    Temukan Ruangan
                  </p>

                  <p className="mt-2 text-base font-semibold text-gray-900 sm:text-lg">
                    Pilih sesuai kebutuhan
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-gray-500">
                    Laboratorium, kelas, dan aula.
                  </p>

                  <Link
                    href="/ruang"
                    className="mt-4 inline-block text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    Lihat daftar ruangan →
                  </Link>
                </div>

                {/* Dua Layanan */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="min-w-0 rounded-xl border border-gray-100 p-4 sm:p-5">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Pengajuan
                    </p>

                    <p className="mt-2 break-words text-sm font-semibold text-gray-900 sm:text-base">
                      Peminjaman
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-gray-400">
                      Ajukan penggunaan ruangan.
                    </p>
                  </div>

                  <div className="min-w-0 rounded-xl border border-gray-100 p-4 sm:p-5">
                    <p className="text-xs text-gray-500 sm:text-sm">
                      Pemantauan
                    </p>

                    <p className="mt-2 break-words text-sm font-semibold text-gray-900 sm:text-base">
                      Cek Status
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-gray-400">
                      Periksa status permohonan.
                    </p>
                  </div>
                </div>

                {/* Akses Layanan */}
                <div className="rounded-xl bg-blue-600 p-4 text-white sm:p-5">
                  <p className="text-sm font-medium text-blue-100">
                    Akses Layanan
                  </p>

                  <p className="mt-2 text-base font-semibold leading-relaxed sm:text-lg">
                    Mulai proses peminjaman ruangan.
                  </p>

                  <Link
                    href="/ruang"
                    className="mt-4 inline-flex items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                  >
                    Mulai Sekarang →
                  </Link>
                </div>

              </div>
            </div>

            <div className="absolute -right-5 -top-5 -z-10 h-40 w-40 rounded-full bg-blue-100/70 blur-3xl" />
          </div>

        </div>
      </section>

      {/* FITUR LAYANAN */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
            FITUR LAYANAN
          </p>

          <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
            Semua kebutuhan peminjaman dalam satu tempat.
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
            PinjamLab menyediakan layanan untuk membantu proses
            penggunaan dan pengelolaan fasilitas ruangan sekolah.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {fitur.map((item) => (
            <div
              key={item.nomor}
              className="group flex h-full min-w-0 flex-col rounded-xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-7"
            >
              <p className="text-sm font-semibold text-blue-600">
                {item.nomor}
              </p>

              <h3 className="mt-6 text-lg font-semibold leading-snug text-gray-900 sm:mt-7 sm:text-xl">
                {item.judul}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-gray-500">
                {item.deskripsi}
              </p>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <span className="text-sm font-medium text-blue-600">
                  Layanan PinjamLab
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CARA MENGGUNAKAN */}
      <section className="border-y border-gray-100 bg-gray-50">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 sm:text-sm">
              CARA MENGGUNAKAN
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
              Peminjaman dalam tiga langkah.
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
              Ikuti tahapan berikut untuk mengajukan peminjaman
              ruangan melalui PinjamLab.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {langkah.map((item) => (
              <div
                key={item.nomor}
                className="min-w-0 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl border border-blue-100 bg-white text-lg font-bold text-blue-600 shadow-sm">
                  {item.nomor}
                </div>

                <h3 className="mt-5 text-base font-semibold text-gray-900 sm:text-lg">
                  {item.judul}
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-500">
                  {item.deskripsi}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="rounded-xl bg-blue-600 px-5 py-10 text-center sm:rounded-2xl sm:px-10 sm:py-14 lg:px-14">

          <p className="text-xs font-semibold uppercase tracking-widest text-blue-100 sm:text-sm">
            PINJAMLAB
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Temukan ruangan yang sesuai dengan kebutuhanmu.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
            Mulai dengan melihat daftar ruangan dan ajukan
            peminjaman melalui sistem PinjamLab.
          </p>

          <Link
            href="/ruang"
            className="mt-7 inline-flex w-full items-center justify-center rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 sm:mt-8 sm:w-auto"
          >
            Jelajahi Ruangan →
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 bg-white px-4 py-7 sm:px-6 sm:py-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="text-xl font-bold text-gray-900">
              Pinjam<span className="text-blue-600">Lab</span>
            </p>

            <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
              Sistem Peminjaman Ruang dan Laboratorium Sekolah.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500 sm:text-sm">
            <Link
              href="/ruang"
              className="transition hover:text-blue-600"
            >
              Daftar Ruangan
            </Link>

            <Link
              href="/cek"
              className="transition hover:text-blue-600"
            >
              Cek Peminjaman
            </Link>
          </div>

        </div>

        <div className="mx-auto mt-6 max-w-7xl border-t border-gray-100 pt-5">
          <p className="text-center text-xs text-gray-400">
            PinjamLab · Sistem Pengelolaan Ruangan Sekolah
          </p>
        </div>
      </footer>

    </main>
  );
}
