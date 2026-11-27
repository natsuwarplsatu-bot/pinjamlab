
import { ambilRuang } from "@/data/ambil";
import KartuRuang from "@/components/KartuRuang";

export default async function HalamanRuang() {
  const semuaRuang = await ambilRuang();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Daftar Ruang
        </h1>

        <p className="mt-2 text-slate-600">
          Pilih ruang yang ingin kamu gunakan.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {semuaRuang.map((ruang) => (
            <KartuRuang
              key={ruang.id}
              ruang={ruang}
            />
          ))}
        </div>

        {semuaRuang.length === 0 && (
          <p className="mt-8 text-center text-slate-500">
            Belum ada data ruang tersedia.
          </p>
        )}
      </div>
    </main>
  );
}
