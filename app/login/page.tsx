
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
        <main className="flex min-h-screen items-center justify-center bg-white">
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
    <main className="flex min-h-screen items-center justify-center bg-white px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            PinjamLab
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Sistem Informasi Peminjaman Ruangan
          </p>
        </div>

        <section className="rounded-xl border border-gray-200 bg-white p-7 sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-semibold text-gray-900">
              Masuk Admin
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Masuk untuk mengelola data ruangan dan pengajuan
              peminjaman.
            </p>
          </div>

          <FormMasuk
            dari={typeof dari === "string" ? dari : "/admin"}
          />
        </section>

        <p className="mt-6 text-center text-xs text-gray-400">
          PinjamLab · Sistem Pengelolaan Ruangan
        </p>
      </div>
    </main>
  );
}
