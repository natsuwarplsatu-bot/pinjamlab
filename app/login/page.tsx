
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { NAMA_COOKIE, tokenSah } from "@/lib/sesi";
import FormMasuk from "@/components/FormMasuk";

export const metadata: Metadata = {
  title: "Masuk Admin",
};

type LoginContentProps = {
  searchParams: PageProps<"/login">["searchParams"];
};

export default function Login({
  searchParams,
}: PageProps<"/login">) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
          <p className="text-sm text-gray-500">
            Memuat halaman login...
          </p>
        </main>
      }
    >
      <KontenLogin searchParams={searchParams} />
    </Suspense>
  );
}

async function KontenLogin({
  searchParams,
}: LoginContentProps) {
  await connection();

  const { dari } = await searchParams;

  if (
    await tokenSah(
      (await cookies()).get(NAMA_COOKIE)?.value
    )
  ) {
    redirect("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-5 py-12">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            PinjamLab
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sistem Informasi Peminjaman Ruangan
          </p>
        </div>

        {/* Login Card */}
        <section className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">

          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
              Administrator
            </p>

            <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
              Selamat Datang
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Silakan masuk menggunakan akun admin untuk
              mengelola data ruangan dan pengajuan peminjaman.
            </p>
          </div>

          <FormMasuk
            dari={typeof dari === "string" ? dari : "/admin"}
          />

        </section>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            PinjamLab
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Sistem Pengelolaan Peminjaman Ruangan
          </p>
        </div>

      </div>
    </main>
  );
}
