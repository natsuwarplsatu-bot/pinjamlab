
import type { Metadata } from "next";
import { ambilRuang } from "@/data/ambil";
import KartuRuang from "@/components/KartuRuang";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    default: "Ruang",
    template: "%s · Ruang",
  },
};

type Props = {
  searchParams: Promise<{
    jenis?: string;
  }>;
};

export default async function RuangPage({ searchParams }: Props) {
  const params = await searchParams;

  const jenisValid = ["lab", "kelas", "aula"].includes(
    params.jenis ?? ""
  );

  const jenis = jenisValid ? params.jenis : undefined;

  const daftarRuang = await ambilRuang(jenis);

  const filter = [
    { label: "Semua", value: "" },
    { label: "Laboratorium", value: "lab" },
    { label: "Kelas", value: "kelas" },
    { label: "Aula", value: "aula" },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Daftar Ruangan
          </h1>

          <p className="mt-2 text-gray-500">
            Temukan ruangan yang sesuai dengan kebutuhanmu.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {filter.map((item) => {
            const aktif = (jenis ?? "") === item.value;

            return (
              <Link
                key={item.value}
                href={
                  item.value
                    ? `/ruang?jenis=${item.value}`
                    : "/ruang"
                }
                className={`rounded-lg px-5 py-2 text-sm font-medium transition ${
                  aktif
                    ? "bg-blue-600 text-white"
                    : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="mb-5 text-sm text-gray-500">
          Menampilkan {daftarRuang.length} ruangan
        </div>

        {daftarRuang.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {daftarRuang.map((ruang) => (
              <KartuRuang key={ruang.id} ruang={ruang} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed bg-white py-16 text-center">
            <p className="font-medium text-gray-700">
              Belum ada ruangan tersedia.
            </p>
            <p className="mt-2 text-sm text-gray-400">
              Coba pilih jenis ruangan lainnya.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
