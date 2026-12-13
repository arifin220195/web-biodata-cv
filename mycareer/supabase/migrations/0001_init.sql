-- MyCareer — initial schema
-- Run in Supabase SQL editor or via `supabase db push`.

create extension if not exists "pgcrypto";

-- ============ enums ============
create type account_type as enum ('student', 'job_seeker', 'professional', 'freelancer', 'mentor');
create type skill_category as enum ('technical', 'soft', 'language', 'other');
create type mentor_status as enum ('pending', 'accepted', 'revoked');
create type subscription_status as enum ('active', 'past_due', 'canceled', 'trialing');
create type payment_status as enum ('pending', 'paid', 'failed', 'refunded');

-- ============ user & profile ============
create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique,
  full_name text,
  title text,
  email text,
  phone text,
  whatsapp text,
  address text,
  birth_date date,
  linkedin text,
  website text,
  socials jsonb not null default '{}'::jsonb,
  summary text,
  description text,
  career_objective text,
  avatar_url text,
  account_type account_type not null default 'student',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table user_settings (
  user_id uuid primary key references auth.users (id) on delete cascade,
  theme text not null default 'system',
  language text not null default 'id',
  autosave boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============ education & experience ============
create table educations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  institution text not null,
  level text,
  major text,
  start_year int,
  end_year int,
  description text,
  achievement text,
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table experiences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  position text not null,
  company text,
  employment_type text,
  location text,
  start_date date,
  end_date date,
  is_current boolean not null default false,
  description text,
  position_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table experience_activities (
  id uuid primary key default gen_random_uuid(),
  experience_id uuid not null references experiences (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text,
  activity_date date,
  position int not null default 0,
  created_at timestamptz not null default now()
);

-- ============ portfolio ============
create table skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  category skill_category not null default 'technical',
  proficiency int not null default 0 check (proficiency between 0 and 100),
  description text,
  position int not null default 0,
  created_at timestamptz not null default now()
);

create table certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  issuer text,
  issued_date date,
  credential_url text,
  file_path text,
  created_at timestamptz not null default now()
);

create table achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  institution text,
  achieved_date date,
  description text,
  file_path text,
  created_at timestamptz not null default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text,
  url text,
  repo_url text,
  start_date date,
  end_date date,
  position int not null default 0,
  created_at timestamptz not null default now()
);

create table project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  file_path text not null,
  caption text,
  position int not null default 0,
  created_at timestamptz not null default now()
);

-- ============ documents ============
create table documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  experience_id uuid references experiences (id) on delete set null,
  name text not null,
  mime_type text,
  file_path text not null,
  file_size bigint,
  is_private boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============ website ============
create table website_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  preview_image text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table websites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  subdomain text unique,
  template_id uuid references website_templates (id) on delete set null,
  is_published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint subdomain_format check (subdomain is null or subdomain ~ '^[a-z0-9]([a-z0-9-]{1,30}[a-z0-9])$')
);

create table website_themes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null default 'Default',
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table website_sections (
  id uuid primary key default gen_random_uuid(),
  website_id uuid not null references websites (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null,
  position int not null default 0,
  is_visible boolean not null default true,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ============ mentor ============
create table mentors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  mentor_user_id uuid references auth.users (id) on delete set null,
  mentor_email text not null,
  status mentor_status not null default 'pending',
  created_at timestamptz not null default now(),
  unique (user_id, mentor_email)
);

create table mentor_invitations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  email text not null,
  token text not null unique default encode(gen_random_bytes(24), 'hex'),
  status mentor_status not null default 'pending',
  expires_at timestamptz not null default now() + interval '14 days',
  created_at timestamptz not null default now()
);

create table mentor_comments (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references mentors (id) on delete cascade,
  owner_id uuid not null references auth.users (id) on delete cascade,
  experience_id uuid references experiences (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

-- ============ resume ============
create table resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'CV Utama',
  template text not null default 'classic',
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table resume_sections (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references resumes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null,
  position int not null default 0,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table resume_snapshots (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references resumes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now()
);

-- ============ platform ============
create table plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price int not null default 0,
  features jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id uuid references plans (id) on delete set null,
  status subscription_status not null default 'trialing',
  period_start timestamptz not null default now(),
  period_end timestamptz,
  created_at timestamptz not null default now()
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid references subscriptions (id) on delete set null,
  user_id uuid not null references auth.users (id) on delete cascade,
  amount int not null default 0,
  status payment_status not null default 'pending',
  provider text,
  provider_ref text,
  created_at timestamptz not null default now()
);

create table admin_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references auth.users (id) on delete set null,
  action text not null,
  target text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ============ indexes ============
create index on educations (user_id);
create index on experiences (user_id);
create index on experience_activities (experience_id);
create index on experience_activities (user_id);
create index on skills (user_id);
create index on certificates (user_id);
create index on achievements (user_id);
create index on projects (user_id);
create index on project_media (project_id);
create index on documents (user_id);
create index on website_sections (website_id);
create index on mentors (mentor_user_id);
create index on mentor_comments (owner_id);
create index on resumes (user_id);
create index on subscriptions (user_id);
create index on payments (user_id);

-- ============ updated_at trigger ============
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated before update on profiles for each row execute function set_updated_at();
create trigger trg_user_settings_updated before update on user_settings for each row execute function set_updated_at();
create trigger trg_educations_updated before update on educations for each row execute function set_updated_at();
create trigger trg_experiences_updated before update on experiences for each row execute function set_updated_at();
create trigger trg_websites_updated before update on websites for each row execute function set_updated_at();
create trigger trg_resumes_updated before update on resumes for each row execute function set_updated_at();

-- ============ auto-create profile on signup ============
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;

  insert into public.user_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ============ Row Level Security ============
alter table profiles enable row level security;
alter table user_settings enable row level security;
alter table educations enable row level security;
alter table experiences enable row level security;
alter table experience_activities enable row level security;
alter table skills enable row level security;
alter table certificates enable row level security;
alter table achievements enable row level security;
alter table projects enable row level security;
alter table project_media enable row level security;
alter table documents enable row level security;
alter table websites enable row level security;
alter table website_themes enable row level security;
alter table website_sections enable row level security;
alter table mentors enable row level security;
alter table mentor_invitations enable row level security;
alter table mentor_comments enable row level security;
alter table resumes enable row level security;
alter table resume_sections enable row level security;
alter table resume_snapshots enable row level security;
alter table subscriptions enable row level security;
alter table payments enable row level security;
alter table website_templates enable row level security;
alter table plans enable row level security;
alter table admin_logs enable row level security;

-- Owner-only policies (auth.uid() must match the row owner)
do $$
declare
  t text;
  owner_col text;
begin
  foreach t in array array[
    'user_settings','educations','experiences','experience_activities','skills',
    'certificates','achievements','projects','project_media','documents',
    'websites','website_themes','website_sections','mentors','mentor_invitations',
    'resumes','resume_sections','resume_snapshots','subscriptions','payments'
  ]
  loop
    owner_col := case when t = 'user_settings' then 'user_id' else 'user_id' end;
    execute format('create policy %I_select on %I for select using (auth.uid() = %I)', t, t, owner_col);
    execute format('create policy %I_insert on %I for insert with check (auth.uid() = %I)', t, t, owner_col);
    execute format('create policy %I_update on %I for update using (auth.uid() = %I) with check (auth.uid() = %I)', t, t, owner_col, owner_col);
    execute format('create policy %I_delete on %I for delete using (auth.uid() = %I)', t, t, owner_col);
  end loop;
end;
$$;

-- profiles keyed by id
create policy profiles_select on profiles for select using (auth.uid() = id);
create policy profiles_insert on profiles for insert with check (auth.uid() = id);
create policy profiles_update on profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy profiles_delete on profiles for delete using (auth.uid() = id);

-- mentor_comments: owner can manage; mentor can read own-mentored owners
create policy mentor_comments_owner_all on mentor_comments
  for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy mentor_comments_mentor_read on mentor_comments
  for select using (
    exists (
      select 1 from mentors m
      where m.id = mentor_comments.mentor_id
        and m.mentor_user_id = auth.uid()
        and m.status = 'accepted'
    )
  );
create policy mentor_comments_mentor_insert on mentor_comments
  for insert with check (
    exists (
      select 1 from mentors m
      where m.id = mentor_comments.mentor_id
        and m.mentor_user_id = auth.uid()
        and m.status = 'accepted'
    )
  );

-- public read for published sites / templates / plans
create policy website_templates_public_read on website_templates for select using (is_active);
create policy plans_public_read on plans for select using (is_active);
create policy websites_public_read on websites for select using (is_published);
create policy website_sections_public_read on website_sections for select using (
  exists (select 1 from websites w where w.id = website_sections.website_id and w.is_published)
);

-- mentor can read journals of owners who granted access
create policy experiences_mentor_read on experiences for select using (
  exists (
    select 1 from mentors m
    where m.user_id = experiences.user_id
      and m.mentor_user_id = auth.uid()
      and m.status = 'accepted'
  )
);
