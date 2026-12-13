"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function text(v: FormDataEntryValue | null) {
  const s = String(v ?? "").trim();
  return s.length ? s : null;
}

export async function addExperience(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const position = text(formData.get("position"));
  if (!position) {
    redirect(`/pengalaman?error=${encodeURIComponent("Posisi wajib diisi.")}`);
  }

  const { error } = await supabase.from("experiences").insert({
    user_id: user.id,
    position,
    company: text(formData.get("company")),
    employment_type: text(formData.get("employment_type")),
    location: text(formData.get("location")),
    start_date: text(formData.get("start_date")),
    end_date: text(formData.get("end_date")),
    is_current: formData.get("is_current") === "on",
    description: text(formData.get("description")),
  });

  if (error) {
    redirect(`/pengalaman?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/pengalaman");
  revalidatePath("/dashboard");
  redirect("/pengalaman?ok=1");
}

export async function deleteExperience(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const id = String(formData.get("id") ?? "");
  await supabase.from("experiences").delete().eq("id", id).eq("user_id", user.id);

  revalidatePath("/pengalaman");
  revalidatePath("/dashboard");
}
