
import type { Metadata } from "next";
import { Suspense } from "react";
import { keluar } from "@/app/login/action";
import { pastikanAdmin } from "@/lib/sesi";
import { connection } from "next/server";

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
    <div>
      <div className="mb-6 flex items-center justify-between rounded-lg bg-slate-800 px-4 py-2 text-white">
        <span className="font-semibold">Panel Admin</span>

        <form action={keluar}>
          <button
            type="submit"
            className="text-sm underline"
          >
            Keluar
          </button>
        </form>
      </div>

      {children}
    </div>
  );
}

export default function AdminLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <Suspense
      fallback={
        <p className="p-4 text-slate-500">
          Memuat panel admin...
        </p>
      }
    >
      <IsiAdminLayout>{children}</IsiAdminLayout>
    </Suspense>
  );
}
