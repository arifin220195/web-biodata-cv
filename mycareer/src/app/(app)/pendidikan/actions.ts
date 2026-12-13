"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function text(v: FormDataEntryValue | null) {
  const s = String(v ?? "").trim();
  return s.length ? s : null;
}

function int(v: FormDataEntryValue | null) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.trunc(n) : null;
}

export async function addEducation(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const institution = text(formData.get("institution"));
  if (!institution) {
    redirect(`/pendidikan?error=${encodeURIComponent("Institusi wajib diisi.")}`);
  }

  const { error } = await supabase.from("educations").insert({
    user_id: user.id,
    institution,
    level: text(formData.get("level")),
    major: text(formData.get("major")),
    start_year: int(formData.get("start_year")),
    end_year: int(formData.get("end_year")),
    description: text(formData.get("description")),
    achievement: text(formData.get("achievement")),
  });

  if (error) {
    redirect(`/pendidikan?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/pendidikan");
  revalidatePath("/dashboard");
  redirect("/pendidikan?ok=1");
}

export async function deleteEducation(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const id = String(formData.get("id") ?? "");
  await supabase.from("educations").delete().eq("id", id).eq("user_id", user.id);

  revalidatePath("/pendidikan");
  revalidatePath("/dashboard");
}
