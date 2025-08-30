// src/lib/db.ts
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

type Preorder = {
  hoodie_id: string;
  size: "S" | "M" | "L" | "XL" | "XXL";
  quantity: number;
  phone_number: string;
};

export async function savePreorder({
  hoodie_id,
  size,
  quantity,
  phone_number,
}: Preorder) {
  const { error } = await supabase.from("hoodie_preorders").insert({
    hoodie_id,
    size,
    quantity,
    phone_number,
    // payment_status defaults to 'pending' in DB
  });
  if (error) throw error;
}
