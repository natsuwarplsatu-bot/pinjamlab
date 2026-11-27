
import { Suspense } from "react";
import { ambilRuang } from "@/data/ambil";
import FormAjukanPinjam from "@/components/FormAjukan";

async function IsiHalamanPeminjaman() {
  const semuaRuang = await ambilRuang();

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900">
          Ajukan Peminjaman
        </h1>

        <p className="mt-2 text-slate-600">
          Isi formulir berikut untuk mengajukan peminjaman ruangan.
        </p>

        <FormAjukanPinjam daftarRuang={semuaRuang} />
      </div>
    </main>
  );
}

export default function HalamanPeminjaman() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 px-6 py-12">
          <div className="mx-auto max-w-3xl">
            <p className="text-slate-600">
              Memuat data peminjaman...
            </p>
          </div>
        </main>
      }
    >
      <IsiHalamanPeminjaman />
    </Suspense>
  );
}
