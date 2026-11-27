
import Link from "next/link";

type Props = {
  ruang: {
    id: number;
    nama: string;
    jenis: string;
    kapasitas: number;
    lokasi: string;
    aktif: boolean;
  };
};

export default function KartuRuang({ ruang }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
        {ruang.jenis}
      </span>

      <h2 className="mt-5 text-xl font-bold text-slate-900">
        {ruang.nama}
      </h2>

      <div className="mt-4 space-y-2 text-sm text-slate-600">
        <p>Kapasitas: {ruang.kapasitas} orang</p>
        <p>Lokasi: {ruang.lokasi}</p>

        <p>
          Status:{" "}
          <span
            className={
              ruang.aktif
                ? "font-medium text-green-600"
                : "font-medium text-red-600"
            }
          >
            {ruang.aktif ? "Aktif" : "Tidak Aktif"}
          </span>
        </p>
      </div>

      <Link
        href={`/ruang/${ruang.id}`}
        className="mt-6 block rounded-lg bg-blue-600 px-4 py-2.5 text-center font-medium text-white hover:bg-blue-700"
      >
        Lihat Detail
      </Link>
    </div>
  );
}
