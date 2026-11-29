
"use client";

import { useActionState } from "react";
import { masuk, type HasilMasuk } from "@/app/login/action";

export default function FormMasuk({ dari }: { dari: string }) {
  const [hasil, kirim, sedangKirim] = useActionState<
    HasilMasuk,
    FormData
  >(masuk, { pesan: "" });

  return (
    <form action={kirim} className="space-y-5">
      <input type="hidden" name="dari" value={dari} />

      {/* Input Kata Sandi */}
      <div className="space-y-2">
        <label
          htmlFor="sandi"
          className="block text-sm font-medium text-gray-700"
        >
          Kata Sandi
        </label>

        <input
          id="sandi"
          type="password"
          name="sandi"
          placeholder="Masukkan kata sandi admin"
          autoComplete="current-password"
          required
          disabled={sedangKirim}
          className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-50"
        />
      </div>

      {/* Pesan Error */}
      {hasil.pesan && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3"
        >
          <p className="text-sm leading-relaxed text-red-700">
            {hasil.pesan}
          </p>
        </div>
      )}

      {/* Tombol Masuk */}
      <button
        type="submit"
        disabled={sedangKirim}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sedangKirim ? "Memeriksa..." : "Masuk Admin"}
      </button>

      <p className="text-center text-xs text-gray-400">
        Halaman khusus administrator PinjamLab
      </p>
    </form>
  );
}
