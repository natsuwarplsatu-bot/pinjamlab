"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";

const menu = [
  { href: "/ruang", teks: "Daftar Ruang" },
  { href: "/peminjaman", teks: "Ajukan Peminjaman" },
  { href: "/jadwal", teks: "Jadwal Publik" },
  { href: "/cek", teks: "Cek Status" },
  { href: "/admin", teks: "Admin" },
];

function IsiNavbar() {
  const pathname = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-blue-700 transition-colors duration-200 hover:text-blue-800"
          onClick={() => setMenuTerbuka(false)}
        >
          PinjamLab
        </Link>

        {/* Menu Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {menu.map((m) => {
            const aktif =
              pathname === m.href ||
              (m.href !== "/" && pathname.startsWith(`${m.href}/`));

            return (
              <Link
                key={m.href}
                href={m.href}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  aktif
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-blue-700"
                }`}
              >
                {m.teks}

                {aktif && (
                  <span className="absolute inset-x-4 -bottom-[13px] h-0.5 rounded-full bg-blue-600 animate-[fadeIn_200ms_ease-out]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          aria-label={menuTerbuka ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuTerbuka}
          onClick={() => setMenuTerbuka(!menuTerbuka)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition-colors duration-200 hover:bg-gray-50 md:hidden"
        >
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                menuTerbuka ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                menuTerbuka ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                menuTerbuka ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Menu Mobile */}
      <div
        className={`grid overflow-hidden border-t border-gray-100 transition-all duration-300 ease-in-out md:hidden ${
          menuTerbuka
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <div className="space-y-1 px-5 py-3">
            {menu.map((m, index) => {
              const aktif =
                pathname === m.href ||
                pathname.startsWith(`${m.href}/`);

              return (
                <Link
                  key={m.href}
                  href={m.href}
                  onClick={() => setMenuTerbuka(false)}
                  style={{ transitionDelay: menuTerbuka ? `${index * 35}ms` : "0ms" }}
                  className={`block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    aktif
                      ? "translate-x-1 bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:translate-x-1 hover:bg-gray-50 hover:text-blue-700"
                  } ${
                    menuTerbuka
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-2 opacity-0"
                  }`}
                >
                  {m.teks}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <nav className="border-b border-gray-200 bg-white px-5 py-4 sm:px-8">
          <span className="text-xl font-bold text-blue-700">
            PinjamLab
          </span>
        </nav>
      }
    >
      <IsiNavbar />
    </Suspense>
  );
}