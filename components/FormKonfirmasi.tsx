
"use client";

import type { ReactNode } from "react";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  pesan: string;
  className?: string;
  children: ReactNode;
};

export default function FormKonfirmasi({
  action,
  pesan,
  className,
  children,
}: Props) {
  return (
    <form
      action={action}
      className={className}
      onSubmit={(event) => {
        const yakin = window.confirm(pesan);

        if (!yakin) {
          event.preventDefault();
        }
      }}
    >
      {children}
    </form>
  );
}
