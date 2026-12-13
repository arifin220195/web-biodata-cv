import { createClient } from "@/lib/supabase/server";
import { addExperience, deleteExperience } from "./actions";

const input =
  "mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700";
const label = "block text-sm font-medium";

const types = [
  "Full-time",
  "Part-time",
  "Internship",
  "Freelance",
  "Contract",
  "Volunteer",
];

export default async function PengalamanPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; ok?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: items } = await supabase
    .from("experiences")
    .select("*")
    .order("start_date", { ascending: false });

  const { error, ok } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pengalaman</h1>
        <p className="mt-1 text-sm text-slate-500">
          Riwayat kerja, magang, PKL, atau organisasi.
        </p>
      </div>

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      ) : null}
      {ok ? (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-950 dark:text-green-300">
          Pengalaman ditambahkan.
        </p>
      ) : null}

      <form
        action={addExperience}
        className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900"
      >
        <label className={label}>
          Posisi *
          <input name="position" required className={input} />
        </label>
        <label className={label}>
          Perusahaan / instansi
          <input name="company" className={input} />
        </label>
        <label className={label}>
          Jenis kerja
          <select name="employment_type" className={input}>
            <option value="">—</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          Lokasi
          <input name="location" className={input} />
        </label>
        <label className={label}>
          Mulai
          <input name="start_date" type="date" className={input} />
        </label>
        <label className={label}>
          Selesai
          <input name="end_date" type="date" className={input} />
        </label>
        <label className="flex items-center gap-2 text-sm sm:col-span-2">
          <input type="checkbox" name="is_current" />
          Masih berjalan
        </label>
        <label className={`${label} sm:col-span-2`}>
          Deskripsi
          <textarea name="description" rows={3} className={input} />
        </label>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Tambah pengalaman
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {(items ?? []).length === 0 ? (
          <p className="text-sm text-slate-500">Belum ada data.</p>
        ) : (
          items!.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <p className="font-medium">{item.position}</p>
                <p className="text-sm text-slate-500">
                  {[item.company, item.location, item.employment_type]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p className="text-xs text-slate-400">
                  {item.start_date ?? "—"} s.d.{" "}
                  {item.is_current ? "sekarang" : (item.end_date ?? "—")}
                </p>
              </div>
              <form action={deleteExperience}>
                <input type="hidden" name="id" value={item.id} />
                <button
                  type="submit"
                  className="rounded-lg border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 dark:border-red-900 dark:hover:bg-red-950"
                >
                  Hapus
                </button>
              </form>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export const instant = false;
