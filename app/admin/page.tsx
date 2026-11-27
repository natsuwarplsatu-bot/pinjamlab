
import { Suspense } from "react";

import { supabaseAdmin } from "@/lib/supabase_server";
import { pastikanAdmin } from "@/lib/sesi";
import {
  ubahStatusPeminjaman,
  hapusPeminjaman,
} from "@/app/admin/action";

type Props = PageProps<"/admin">;

async function IsiAdmin({ searchParams }: Props) {
  await pastikanAdmin();

  const { info, galat, q, status } = await searchParams;

  const kataKunci = typeof q === "string" ? q.trim() : "";
  const filterStatus =
    typeof status === "string" ? status : "";

  let query = supabaseAdmin
    .from("peminjaman")
    .select("*")
    .order("dibuat", { ascending: false });

  if (
    ["menunggu", "disetujui", "ditolak"].includes(filterStatus)
  ) {
    query = query.eq("status", filterStatus);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Gagal mengambil peminjaman:", error.message);
  }

  const semuaPeminjaman = data ?? [];

  const peminjaman = semuaPeminjaman.filter((item) => {
    const nama = String(item.peminjam ?? "").toLowerCase();
    const id = String(item.id ?? "");

    return (
      nama.includes(kataKunci.toLowerCase()) ||
      id.includes(kataKunci)
    );
  });

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Kelola Peminjaman
        </h1>
      </div>

      {typeof info === "string" && (
        <p className="mb-3 rounded bg-green-100 px-3 py-2 text-green-800">
          {info}
        </p>
      )}

      {typeof galat === "string" && (
        <p className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">
          {galat}
        </p>
      )}

      {error && (
        <p className="mb-3 rounded bg-red-100 px-3 py-2 text-red-800">
          Gagal mengambil data peminjaman.
        </p>
      )}

      {/* Pencarian peminjaman */}
      <form
        action="/admin"
        method="GET"
        className="mb-4 flex flex-wrap gap-2"
      >
        <input
          type="search"
          name="q"
          defaultValue={kataKunci}
          placeholder="Cari nama atau ID peminjam..."
          className="min-w-0 flex-1 rounded border px-3 py-2"
        />

        <select
          name="status"
          defaultValue={filterStatus}
          className="rounded border px-3 py-2"
        >
          <option value="">Semua status</option>
          <option value="menunggu">Menunggu</option>
          <option value="disetujui">Disetujui</option>
          <option value="ditolak">Ditolak</option>
        </select>

        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Cari
        </button>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full rounded-xl border bg-white text-sm">
          <thead className="bg-slate-100 text-left">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Peminjam</th>
              <th className="p-2">Ruang</th>
              <th className="p-2">Tanggal</th>
              <th className="p-2">Waktu</th>
              <th className="p-2">Keperluan</th>
              <th className="p-2">Jumlah</th>
              <th className="p-2">Status</th>
              <th className="p-2">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {peminjaman.length > 0 ? (
              peminjaman.map((item) => (
                <tr key={item.id} className="border-t align-top">
                  <td className="p-2">{item.id}</td>

                  <td className="p-2">
                    {item.peminjam}
                  </td>

                  <td className="p-2">
                    {item.ruang_id}
                  </td>

                  <td className="p-2">
                    {item.tanggal}
                  </td>

                  <td className="p-2 whitespace-nowrap">
                    {item.mulai} - {item.selesai}
                  </td>

                  <td className="p-2">
                    {item.keperluan}
                  </td>

                  <td className="p-2">
                    {item.jumlah_orang} orang
                  </td>

                  <td className="p-2">
                    <span
                      className={
                        item.status === "disetujui"
                          ? "rounded bg-green-100 px-2 py-1 text-green-700"
                          : item.status === "ditolak"
                            ? "rounded bg-red-100 px-2 py-1 text-red-700"
                            : "rounded bg-yellow-100 px-2 py-1 text-yellow-700"
                      }
                    >
                      {item.status ?? "menunggu"}
                    </span>

                    {item.alasan_tolak && (
                      <p className="mt-2 text-xs text-red-600">
                        Alasan: {item.alasan_tolak}
                      </p>
                    )}
                  </td>

                  <td className="min-w-52 space-y-2 p-2">
                    {item.status === "menunggu" && (
                      <>
                        <form action={ubahStatusPeminjaman}>
                          <input
                            type="hidden"
                            name="id"
                            value={item.id}
                          />
                          <input
                            type="hidden"
                            name="status"
                            value="disetujui"
                          />
                          <button
                            type="submit"
                            className="w-full rounded bg-green-600 px-3 py-1.5 text-white hover:bg-green-700"
                          >
                            Setujui
                          </button>
                        </form>

                        <form
                          action={ubahStatusPeminjaman}
                          className="space-y-2"
                        >
                          <input
                            type="hidden"
                            name="id"
                            value={item.id}
                          />
                          <input
                            type="hidden"
                            name="status"
                            value="ditolak"
                          />
                          <input
                            type="text"
                            name="alasan_tolak"
                            placeholder="Alasan penolakan"
                            required
                            minLength={3}
                            className="w-full rounded border px-2 py-1.5"
                          />
                          <button
                            type="submit"
                            className="w-full rounded bg-red-600 px-3 py-1.5 text-white hover:bg-red-700"
                          >
                            Tolak
                          </button>
                        </form>
                      </>
                    )}

                    <form action={hapusPeminjaman}>
                      <input
                        type="hidden"
                        name="id"
                        value={item.id}
                      />
                      <button
                        type="submit"
                        className="w-full rounded border border-red-300 px-3 py-1.5 text-red-600 hover:bg-red-50"
                      >
                        Hapus
                      </button>
                    </form>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={9}
                  className="p-4 text-center text-slate-500"
                >
                  Peminjaman tidak ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Admin(props: Props) {
  return (
    <Suspense
      fallback={
        <p className="p-4 text-slate-500">
          Memuat data peminjaman...
        </p>
      }
    >
      <IsiAdmin {...props} />
    </Suspense>
  );
}
