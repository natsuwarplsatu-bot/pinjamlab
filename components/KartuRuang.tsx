
import Link from "next/link";

type Props = {
  ruang: {
    id: number;
    nama: string;
    jenis: string;
    kapasitas: number;
    lokasi: string;
  };
};

export default function KartuRuang({ ruang }: Props) {
  return (
    <Link
      href={`/ruang/${ruang.id}`}
      className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
    >
      {/* Jenis Ruangan */}
      <div className="mb-5 flex items-center">
        <span className="rounded-md border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
          {ruang.jenis === "lab"
            ? "Laboratorium"
            : ruang.jenis}
        </span>
      </div>

      {/* Nama Ruangan */}
      <h2 className="mb-5 text-xl font-semibold text-gray-900 transition-colors group-hover:text-blue-700">
        {ruang.nama}
      </h2>

      {/* Informasi Ruangan */}
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-gray-400">Lokasi</p>
            <p className="mt-1 text-sm font-medium text-gray-700">
              {ruang.lokasi}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="10" cy="7" r="4" />
              <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>

          <div>
            <p className="text-xs text-gray-400">Kapasitas</p>
            <p className="mt-1 text-sm font-medium text-gray-700">
              {ruang.kapasitas} orang
            </p>
          </div>
        </div>
      </div>

      {/* Detail */}
      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5 mt-6">
        <span className="text-sm font-semibold text-blue-700">
          Lihat Detail
        </span>

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
          →
        </span>
      </div>
    </Link>
  );
}
