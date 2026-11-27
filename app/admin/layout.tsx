import type { Metadata } from "next";
import { Suspense } from "react";
import { keluar } from "@/app/login/action";
import { pastikanAdmin } from "@/lib/sesi";
import { connection } from "next/server";
import FormKonfirmasi from "@/components/FormKonfirmasi";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s · Admin",
  },
};

async function IsiAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  await pastikanAdmin();

  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-gray-900">
              PinjamLab
            </h1>
            <p className="mt-0.5 text-xs text-gray-500">
              Panel Administrasi
            </p>
          </div>

          <FormKonfirmasi
            action={keluar}
            pesan="Apakah kamu yakin ingin keluar dari akun admin?"
            className="inline"
          >
            <button
              type="submit"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
            >
              Keluar
            </button>
          </FormKonfirmasi>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8 sm:py-8">
        {children}
      </div>
    </main>
  );
}

export default function AdminLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-white">
          <p className="text-sm text-gray-500">
            Memuat panel admin...
          </p>
        </main>
      }
    >
      <IsiAdminLayout>{children}</IsiAdminLayout>
    </Suspense>
  );
}