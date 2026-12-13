"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function clean(value: FormDataEntryValue | null) {
  const s = String(value ?? "").trim();
  return s.length ? s : null;
}

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const username = clean(formData.get("username"))?.toLowerCase() ?? null;

  const payload = {
    full_name: clean(formData.get("full_name")),
    username,
    title: clean(formData.get("title")),
    phone: clean(formData.get("phone")),
    whatsapp: clean(formData.get("whatsapp")),
    address: clean(formData.get("address")),
    birth_date: clean(formData.get("birth_date")),
    linkedin: clean(formData.get("linkedin")),
    website: clean(formData.get("website")),
    summary: clean(formData.get("summary")),
    description: clean(formData.get("description")),
    career_objective: clean(formData.get("career_objective")),
    account_type: String(formData.get("account_type") ?? "student"),
  };

  const { error } = await supabase
    .from("profiles")
    .update(payload)
    .eq("id", user.id);

  if (error) {
    redirect(`/profil?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/profil");
  revalidatePath("/dashboard");
  redirect("/profil?ok=1");
}
