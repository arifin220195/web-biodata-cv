import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Proxy guarantees a user, but guard for type safety.
  if (!user) return null;

  const [{ data: profile }, educations, experiences, skills] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).single(),
    supabase.from("educations").select("id", { count: "exact", head: true }),
    supabase.from("experiences").select("id", { count: "exact", head: true }),
    supabase.from("skills").select("id", { count: "exact", head: true }),
  ]);

  const fields = [
    profile?.full_name,
    profile?.title,
    profile?.summary,
    profile?.phone,
    profile?.avatar_url,
    educations.count,
    experiences.count,
    skills.count,
  ];
  const pct = Math.round(
    (fields.filter(Boolean).length / fields.length) * 100,
  );

  const stats = [
    { label: "Pendidikan", value: educations.count ?? 0, href: "/pendidikan" },
    { label: "Pengalaman", value: experiences.count ?? 0, href: "/pengalaman" },
    { label: "Keahlian", value: skills.count ?? 0, href: "/profil" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">
          Halo, {profile?.full_name || user.email}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Kelola profil, pengalaman, dan website profesionalmu.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-3xl font-bold">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Kelengkapan profil</h2>
          <span className="text-sm font-medium text-blue-600">{pct}%</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <Link
          href="/profil"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Lengkapi profil
        </Link>
      </div>

      <p className="text-sm text-slate-500">
        Masuk sebagai {user.email}
      </p>
    </div>
  );
}

export const instant = false;
