import { createClient } from "@/lib/supabase/server";
import { updateProfile } from "./actions";

const input =
  "mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700";
const label = "block text-sm font-medium";

const accountTypes = [
  ["student", "Pelajar / Mahasiswa"],
  ["job_seeker", "Pencari kerja"],
  ["professional", "Profesional"],
  ["freelancer", "Freelancer"],
  ["mentor", "Mentor"],
];

export default async function ProfilPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; ok?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { error, ok } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Profil</h1>
        <p className="mt-1 text-sm text-slate-500">
          Data ini dipakai untuk website dan CV otomatis.
        </p>
      </div>

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      ) : null}
      {ok ? (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-950 dark:text-green-300">
          Profil tersimpan.
        </p>
      ) : null}

      <form
        action={updateProfile}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <section className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Nama lengkap
            <input
              name="full_name"
              defaultValue={profile?.full_name ?? ""}
              className={input}
            />
          </label>
          <label className={label}>
            Username (subdomain)
            <input
              name="username"
              defaultValue={profile?.username ?? ""}
              placeholder="arifin"
              pattern="[a-z0-9][a-z0-9-]{1,30}[a-z0-9]"
              className={input}
            />
          </label>
          <label className={label}>
            Judul profesional
            <input
              name="title"
              defaultValue={profile?.title ?? ""}
              placeholder="Frontend Developer"
              className={input}
            />
          </label>
          <label className={label}>
            Tipe akun
            <select
              name="account_type"
              defaultValue={profile?.account_type ?? "student"}
              className={input}
            >
              {accountTypes.map(([value, text]) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </select>
          </label>
          <label className={label}>
            Telepon
            <input
              name="phone"
              defaultValue={profile?.phone ?? ""}
              className={input}
            />
          </label>
          <label className={label}>
            WhatsApp
            <input
              name="whatsapp"
              defaultValue={profile?.whatsapp ?? ""}
              placeholder="6281234567890"
              className={input}
            />
          </label>
          <label className={label}>
            Alamat
            <input
              name="address"
              defaultValue={profile?.address ?? ""}
              className={input}
            />
          </label>
          <label className={label}>
            Tanggal lahir
            <input
              name="birth_date"
              type="date"
              defaultValue={profile?.birth_date ?? ""}
              className={input}
            />
          </label>
          <label className={label}>
            LinkedIn
            <input
              name="linkedin"
              defaultValue={profile?.linkedin ?? ""}
              className={input}
            />
          </label>
          <label className={label}>
            Website
            <input
              name="website"
              defaultValue={profile?.website ?? ""}
              className={input}
            />
          </label>
        </section>

        <section className="space-y-4">
          <label className={label}>
            Ringkasan profesional
            <textarea
              name="summary"
              rows={3}
              defaultValue={profile?.summary ?? ""}
              className={input}
            />
          </label>
          <label className={label}>
            Deskripsi personal
            <textarea
              name="description"
              rows={3}
              defaultValue={profile?.description ?? ""}
              className={input}
            />
          </label>
          <label className={label}>
            Tujuan karier
            <textarea
              name="career_objective"
              rows={3}
              defaultValue={profile?.career_objective ?? ""}
              className={input}
            />
          </label>
        </section>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Simpan profil
        </button>
      </form>
    </div>
  );
}

export const instant = false;
