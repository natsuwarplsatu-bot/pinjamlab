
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
      className="group block rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:border-blue-300 hover:shadow-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-medium capitalize text-blue-700">
          {ruang.jenis}
        </span>

        <span className="text-xs text-gray-400">
          ID: {ruang.id}
        </span>
      </div>

      <h2 className="mb-3 text-lg font-semibold text-gray-900 group-hover:text-blue-600">
        {ruang.nama}
      </h2>

      <div className="space-y-2 text-sm text-gray-500">
        <p>
          <span className="font-medium text-gray-700">Lokasi:</span>{" "}
          {ruang.lokasi}
        </p>

        <p>
          <span className="font-medium text-gray-700">Kapasitas:</span>{" "}
          {ruang.kapasitas} orang
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="text-sm font-medium text-blue-600">
          Lihat Detail
        </span>

        <span className="text-blue-600 transition-transform group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}
