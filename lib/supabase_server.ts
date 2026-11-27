
import "server-only";
import { createClient } from "@supabase/supabase-js";

export const supabaseServer = createClient(
  process.env.PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);
