
import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilRuang } from "@/data/ambil";
import FormSewa from "@/components/FormPinjam";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function DetailRuang({ params }: Props) {
  const { id } = await params;

  const semuaRuang = await ambilRuang();

  const ruang = semuaRuang.find(
    (item) => item.id === Number(id)
  );

  if (!ruang) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/ruang"
          className="font-medium text-blue-600 hover:underline"
        >
          Kembali ke Katalog
        </Link>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            {ruang.jenis}
          </span>

          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            {ruang.nama}
          </h1>

          <p className="mt-4 leading-relaxed text-slate-600">
            {ruang.deskripsi}
          </p>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Informasi Ruang
            </h2>

            <FormSewa ruangId={ruang.id} />

            <div className="mt-4 space-y-3 text-slate-600">
              <p>
                <strong className="text-slate-900">ID:</strong>{" "}
                {ruang.id}
              </p>

              <p>
                <strong className="text-slate-900">Jenis:</strong>{" "}
                {ruang.jenis}
              </p>

              <p>
                <strong className="text-slate-900">Kapasitas:</strong>{" "}
                {ruang.kapasitas} orang
              </p>

              <p>
                <strong className="text-slate-900">Lokasi:</strong>{" "}
                {ruang.lokasi}
              </p>

              <p>
                <strong className="text-slate-900">Status:</strong>{" "}
                {ruang.aktif ? "Aktif" : "Tidak Aktif"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
