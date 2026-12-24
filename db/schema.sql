-- 겨울 소원 저장소. Supabase의 SQL 편집기에서 한 번 실행한다(다시 실행해도 된다).
-- 표는 밖에서 직접 읽거나 쓸 수 없고, 아래 네 함수로만 드나든다.

create schema if not exists winter;
revoke all on schema winter from public;

create table if not exists winter.paths (
  id text primary key check (id ~ '^p-[a-z0-9]{12,24}$'),
  name text not null check (char_length(name) between 1 and 12),
  owner text not null,            -- 길을 만든 기기(되돌릴 수 없게 바꾼 값)
  visitor text not null,
  at timestamptz not null default now()
);
create table if not exists winter.wishes (
  id uuid primary key default gen_random_uuid(),
  path text not null,             -- 'everyone' 또는 winter.paths의 id
  text text not null check (char_length(text) between 1 and 40),
  kind text not null check (kind in ('lamp', 'gift')),
  x real not null check (x between -12.01 and 12.01),
  z real not null check (z between -7.81 and 7.81),
  hidden boolean not null default false,  -- true로 바꾸면 화면에서 사라진다
  author text not null,           -- 쓴 기기(되돌릴 수 없게 바꾼 값)
  visitor text not null,          -- 접속 주소(되돌릴 수 없게 바꾼 값). 도배를 막는 데만 쓴다
  at timestamptz not null default now()
);
create index if not exists wishes_path_at on winter.wishes (path, at desc);
create index if not exists wishes_visitor_at on winter.wishes (visitor, at desc);
create index if not exists wishes_at on winter.wishes (at desc);
create table if not exists winter.reports (
  wish uuid not null references winter.wishes on delete cascade,
  visitor text not null,
  at timestamptz not null default now(),
  primary key (wish, visitor)
);
create table if not exists winter.secret (one boolean primary key default true check (one), salt text not null);
insert into winter.secret (salt) values (gen_random_uuid()::text || gen_random_uuid()::text) on conflict do nothing;

alter table winter.paths enable row level security;
alter table winter.wishes enable row level security;
alter table winter.reports enable row level security;
alter table winter.secret enable row level security;
revoke all on all tables in schema winter from public, anon, authenticated;

create or replace function winter.blur(v text) returns text language sql stable security definer set search_path = '' as
$$ select encode(sha256(convert_to((select salt from winter.secret) || coalesce(v, ''), 'UTF8')), 'hex') $$;

create or replace function winter.visitor() returns text language plpgsql stable security definer set search_path = '' as $$
declare h json := nullif(current_setting('request.headers', true), '')::json;
begin
  return winter.blur('ip:' || coalesce(h ->> 'cf-connecting-ip', split_part(h ->> 'x-forwarded-for', ',', 1), 'unknown'));
end $$;

create or replace function winter.device(v text) returns text language plpgsql stable security definer set search_path = '' as $$
begin
  if v is null or v !~ '^[a-f0-9]{32}$' then raise exception 'bad_device' using errcode = 'P0001'; end if;
  return winter.blur('device:' || v);
end $$;

create or replace function winter.refuse(v text) returns boolean language sql immutable set search_path = '' as $$
  select v ~* '(https?:|www\.|[a-z0-9-]+\.(com|net|org|kr|io|me|gg|xyz|shop|site|link|ly)\M)'      -- 링크
      or regexp_replace(v, '[^0-9]', '', 'g') ~ '01[016789][0-9]{7,8}'                              -- 전화번호
      or regexp_replace(v, '[\s.,_~!*0-9-]', '', 'g') ~* '(씨발|시발(?!점|역|차|택시)|씨빨|ㅅㅂ|병신|ㅂㅅ|개새끼|좆|지랄|니애미|느금마|섹스|창녀|fuck|bitch|nigger)'
$$;

-- 1. 읽기
create or replace function public.winter_read(p_path text) returns json language sql stable security definer set search_path = '' as $$
  select json_build_object(
    'name', (select name from winter.paths where id = p_path),
    'wishes', coalesce((select json_agg(w) from (
      select id, text, kind, x, z, (extract(epoch from at) * 1000)::bigint as at
      from winter.wishes where path = p_path and not hidden order by winter.wishes.at desc limit 500) w), '[]'::json))
$$;

-- 2. 소원 두기. 한 접속 주소에서 10초에 하나, 10분에 5개, 하루에 30개까지. 전체로는 한 시간에 600개까지
create or replace function public.winter_leave(p_path text, p_text text, p_kind text, p_x real, p_z real, p_device text) returns json language plpgsql volatile security definer set search_path = '' as $$
declare v text := winter.visitor(); d text := winter.device(p_device); t text := btrim(regexp_replace(coalesce(p_text, ''), '[[:space:][:cntrl:]]+', ' ', 'g')); w winter.wishes;
begin
  if char_length(t) not between 1 and 40 then raise exception 'bad_text' using errcode = 'P0001'; end if;
  if winter.refuse(t) then raise exception 'refused' using errcode = 'P0001'; end if;
  if p_path <> 'everyone' and not exists (select 1 from winter.paths where id = p_path) then raise exception 'no_path' using errcode = 'P0001'; end if;
  perform pg_advisory_xact_lock(hashtext(v));
  if exists (select 1 from winter.wishes where visitor = v and at > now() - interval '10 seconds')
    or (select count(*) from winter.wishes where visitor = v and at > now() - interval '10 minutes') >= 5
    or (select count(*) from winter.wishes where visitor = v and at > now() - interval '1 day') >= 30
    or (select count(*) from winter.wishes where at > now() - interval '1 hour') >= 600
  then raise exception 'slow_down' using errcode = 'P0001'; end if;
  insert into winter.wishes (path, text, kind, x, z, author, visitor) values (p_path, t, p_kind, p_x, p_z, d, v) returning * into w;
  return json_build_object('id', w.id, 'text', w.text, 'at', (extract(epoch from w.at) * 1000)::bigint);
end $$;

-- 3. 길 만들기. 한 접속 주소에서 하루에 5개까지
create or replace function public.winter_path(p_name text, p_device text) returns json language plpgsql volatile security definer set search_path = '' as $$
declare v text := winter.visitor(); d text := winter.device(p_device); n text := btrim(regexp_replace(coalesce(p_name, ''), '[[:space:][:cntrl:]]+', ' ', 'g')); i text;
begin
  if char_length(n) not between 1 and 12 then raise exception 'bad_text' using errcode = 'P0001'; end if;
  if winter.refuse(n) then raise exception 'refused' using errcode = 'P0001'; end if;
  perform pg_advisory_xact_lock(hashtext(v));
  if (select count(*) from winter.paths where visitor = v and at > now() - interval '1 day') >= 5 then raise exception 'slow_down' using errcode = 'P0001'; end if;
  i := 'p-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 16);
  insert into winter.paths (id, name, owner, visitor) values (i, n, d, v);
  return json_build_object('id', i, 'name', n);
end $$;

-- 4. 지우기와 신고. 쓴 사람과 길 주인은 바로 지우고, 다른 사람은 신고한다. 서로 다른 세 곳에서 신고하면 가려진다
create or replace function public.winter_remove(p_id uuid, p_device text) returns text language plpgsql volatile security definer set search_path = '' as $$
declare v text := winter.visitor(); d text := winter.device(p_device); w winter.wishes;
begin
  select * into w from winter.wishes where id = p_id; if not found then return 'gone'; end if;
  if w.author = d or exists (select 1 from winter.paths where id = w.path and owner = d) then delete from winter.wishes where id = p_id; return 'removed'; end if;
  perform pg_advisory_xact_lock(hashtext(v));
  if (select count(*) from winter.reports where visitor = v and at > now() - interval '1 day') >= 20 then raise exception 'slow_down' using errcode = 'P0001'; end if;
  insert into winter.reports (wish, visitor) values (p_id, v) on conflict do nothing;
  if (select count(*) from winter.reports where wish = p_id) >= 3 then update winter.wishes set hidden = true where id = p_id; end if;
  return 'reported';
end $$;

revoke all on all functions in schema winter from public, anon, authenticated;
revoke all on function public.winter_read(text), public.winter_leave(text, text, text, real, real, text), public.winter_path(text, text), public.winter_remove(uuid, text) from public;
grant execute on function public.winter_read(text), public.winter_leave(text, text, text, real, real, text), public.winter_path(text, text), public.winter_remove(uuid, text) to anon, authenticated;
notify pgrst, 'reload schema';
