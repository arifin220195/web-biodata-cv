import { createClient } from "@/lib/supabase/server";
import { addEducation, deleteEducation } from "./actions";

const input =
  "mt-1 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-blue-500 dark:border-slate-700";
const label = "block text-sm font-medium";

export default async function PendidikanPage({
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
    .from("educations")
    .select("*")
    .order("start_year", { ascending: false });

  const { error, ok } = await searchParams;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Pendidikan</h1>
        <p className="mt-1 text-sm text-slate-500">
          Tambahkan riwayat pendidikan. Muncul otomatis di website dan CV.
        </p>
      </div>

      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      ) : null}
      {ok ? (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 dark:bg-green-950 dark:text-green-300">
          Pendidikan ditambahkan.
        </p>
      ) : null}

      <form
        action={addEducation}
        className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900"
      >
        <label className={label}>
          Institusi *
          <input name="institution" required className={input} />
        </label>
        <label className={label}>
          Jenjang
          <input name="level" placeholder="S1 / SMA / SMK" className={input} />
        </label>
        <label className={label}>
          Jurusan
          <input name="major" className={input} />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className={label}>
            Tahun mulai
            <input name="start_year" type="number" min="1950" className={input} />
          </label>
          <label className={label}>
            Tahun selesai
            <input name="end_year" type="number" min="1950" className={input} />
          </label>
        </div>
        <label className={`${label} sm:col-span-2`}>
          Deskripsi
          <textarea name="description" rows={2} className={input} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          Prestasi
          <input name="achievement" className={input} />
        </label>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Tambah pendidikan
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
                <p className="font-medium">
                  {item.institution}
                  {item.major ? ` — ${item.major}` : ""}
                </p>
                <p className="text-sm text-slate-500">
                  {[item.level, item.start_year, item.end_year]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <form action={deleteEducation}>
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
