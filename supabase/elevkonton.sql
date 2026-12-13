-- Elevkonton och låsta topplistor i DLG Arcade.
--
-- Eleverna loggar in med sitt Google-konto på skolan (@utb.lidkoping.se) och väljer ett alias ur
-- färdiga ordlistor, t.ex. "Snabba Uttern 42". Det går inte att skriva ett eget namn. Topplistorna
-- tar alltid namnet från aliaset i databasen, oavsett vad webbläsaren skickar.
--
-- Gamla resultat (sparade utan inloggning) döljs men raderas inte. De ligger kvar i tabellerna
-- med user_id = null och kan tas bort i Table Editor.
--
-- Kör en gång i Supabase: SQL Editor -> New query -> klistra in -> Run. Filen går att köra igen.
--
-- Supabase -> Authentication -> URL Configuration -> Redirect URLs måste innehålla sidan
-- logga-in.html på sajtens adress, t.ex. https://<sajten>/logga-in.html

/* ---------- Vem får spara? ---------- */

-- Inloggad med Google på skolans domän. Kontrolleras i databasen, inte i webbläsaren.
create or replace function public.ar_skolkonto() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'provider', '') = 'google'
     and lower(coalesce(auth.jwt() ->> 'email', '')) like '%@utb.lidkoping.se'
$$;

/* ---------- Aliasorden ----------
   Bestämd form, så att det blir "Snabba Uttern". Adjektiv högst 8 tecken och djur högst 8, så att
   alias + nummer ryms i 20 tecken (gränsen i Begreppsracet och Nästa ord).
   Lägg gärna till ord, men ta inte bort ord som redan används. */
create or replace function public.alias_adjektiv() returns text[]
language sql immutable set search_path = '' as $$
  select array['Snabba','Modiga','Glada','Lugna','Kloka','Starka','Smarta','Vilda','Pigga','Listiga',
               'Flinka','Tappra','Coola','Gyllene','Kvicka','Nyfikna','Lyckliga','Mysiga','Trygga','Mäktiga',
               'Ivriga','Rappa','Fräcka','Stolta','Lysande','Sköna','Raska','Envisa','Lekfulla','Vänliga']
$$;

create or replace function public.alias_djur() returns text[]
language sql immutable set search_path = '' as $$
  select array['Uttern','Räven','Ugglan','Björnen','Älgen','Vargen','Haren','Lodjuret','Bävern','Ekorren',
               'Falken','Örnen','Svanen','Sälen','Delfinen','Pandan','Tigern','Lejonet','Grodan','Humlan',
               'Fjärilen','Valen','Hjorten','Tranan','Korpen','Gäddan','Laxen','Kängurun','Draken','Mården']
$$;

-- Orden till sidan där aliaset väljs (logga-in.html).
create or replace function public.aliasord() returns json
language sql immutable set search_path = '' as $$
  select json_build_object('adjektiv', public.alias_adjektiv(), 'djur', public.alias_djur())
$$;

/* ---------- Profilen ---------- */

create table if not exists public."ArcadeProfil" (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  alias      text not null unique check (char_length(alias) between 3 and 20),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public."ArcadeProfil" enable row level security;

-- Var och en ser bara sin egen profil. Ändringar görs bara via välj_alias() nedan.
drop policy if exists "Eleven ser sin profil" on public."ArcadeProfil";
create policy "Eleven ser sin profil" on public."ArcadeProfil"
  for select to authenticated using (user_id = auth.uid());

revoke all on public."ArcadeProfil" from anon, authenticated;
grant select (alias, created_at) on public."ArcadeProfil" to authenticated;

/* ---------- Topplistorna ---------- */

-- Sätter användaren och aliaset på varje nytt resultat. Det som webbläsaren skickar som namn ignoreras.
create or replace function public.satt_alias_pa_resultat() returns trigger
language plpgsql security definer set search_path = '' as $$
declare a text;
begin
  select p.alias into a from public."ArcadeProfil" p where p.user_id = auth.uid();
  if a is null then
    raise exception 'Välj ett alias innan du sparar.' using errcode = '42501';
  end if;
  new.user_id := auth.uid();
  new.name := a;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['ArcadeScore', 'Highscore', 'SnakeHighscore', 'NastaOrdHighscore'] loop
    execute format('alter table public.%I add column if not exists user_id uuid references auth.users (id) on delete cascade', t);
    execute format('create index if not exists %I on public.%I (user_id)', lower(t) || '_user_id', t);

    execute format('drop trigger if exists satt_alias on public.%I', t);
    execute format('create trigger satt_alias before insert on public.%I for each row execute function public.satt_alias_pa_resultat()', t);

    -- Bort med de gamla öppna reglerna.
    execute format('drop policy if exists "Alla kan läsa" on public.%I', t);
    execute format('drop policy if exists "Alla kan spara resultat" on public.%I', t);

    -- Alla får läsa topplistan, men bara resultat sparade med inloggning (gamla anonyma döljs).
    execute format('drop policy if exists "Alla läser inloggade resultat" on public.%I', t);
    execute format('create policy "Alla läser inloggade resultat" on public.%I for select to anon, authenticated using (user_id is not null)', t);

    -- Bara skolkonton med alias får spara, och bara som sig själva.
    execute format('drop policy if exists "Skolkonton sparar sina resultat" on public.%I', t);
    execute format('create policy "Skolkonton sparar sina resultat" on public.%I for insert to authenticated with check (user_id = auth.uid() and public.ar_skolkonto())', t);

    -- Ingen kan ändra eller radera via webben, och user_id lämnas aldrig ut.
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- Kolumnrättigheter: vad som får läsas och vad webbläsaren själv får fylla i (namn och user_id sätts av databasen).
grant select (id, game, name, score, list, difficulty, created_at) on public."ArcadeScore"      to anon, authenticated;
grant insert (game, score, list, difficulty)                       on public."ArcadeScore"      to authenticated;
grant select (id, name, score, list, difficulty, created_at)       on public."SnakeHighscore"   to anon, authenticated;
grant insert (score, list, difficulty)                             on public."SnakeHighscore"   to authenticated;
grant select (id, name, score, created_at)                         on public."Highscore"        to anon, authenticated;
grant insert (score)                                               on public."Highscore"        to authenticated;
grant select (id, name, score, created_at)                         on public."NastaOrdHighscore" to anon, authenticated;
grant insert (score)                                               on public."NastaOrdHighscore" to authenticated;

/* ---------- Välja och byta alias ---------- */

-- Eleven väljer adjektiv och djur, databasen lägger till ett ledigt nummer (1–99).
-- Byter eleven alias får alla elevens resultat det nya namnet.
create or replace function public.valj_alias(adjektiv text, djur text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  nytt text;
  forsok int := 0;
begin
  if uid is null or not public.ar_skolkonto() then
    raise exception 'Bara skolans Google-konton kan välja alias.' using errcode = '42501';
  end if;
  if not (adjektiv = any(public.alias_adjektiv())) or not (djur = any(public.alias_djur())) then
    raise exception 'Välj orden ur listorna.' using errcode = '22023';
  end if;

  loop
    forsok := forsok + 1;
    nytt := adjektiv || ' ' || djur || ' ' || (1 + floor(random() * 99))::int;
    exit when not exists (select 1 from public."ArcadeProfil" p where p.alias = nytt and p.user_id <> uid);
    if forsok > 60 then
      raise exception 'Den kombinationen är full – välj ett annat ord.' using errcode = '23505';
    end if;
  end loop;

  insert into public."ArcadeProfil" (user_id, alias) values (uid, nytt)
    on conflict (user_id) do update set alias = excluded.alias, updated_at = now();

  update public."ArcadeScore"       set name = nytt where user_id = uid;
  update public."Highscore"         set name = nytt where user_id = uid;
  update public."SnakeHighscore"    set name = nytt where user_id = uid;
  update public."NastaOrdHighscore" set name = nytt where user_id = uid;
  return nytt;
end $$;

-- Eleven tar bort sitt alias och alla sina resultat. Inloggningen i Supabase finns kvar
-- (tas bort av en administratör under Authentication -> Users om eleven vill det).
create or replace function public.radera_mina_resultat() returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then return; end if;
  delete from public."ArcadeScore"       where user_id = uid;
  delete from public."Highscore"         where user_id = uid;
  delete from public."SnakeHighscore"    where user_id = uid;
  delete from public."NastaOrdHighscore" where user_id = uid;
  delete from public."ArcadeProfil"      where user_id = uid;
end $$;

revoke execute on function public.valj_alias(text, text), public.radera_mina_resultat() from public, anon;
grant execute on function public.valj_alias(text, text), public.radera_mina_resultat() to authenticated;
grant execute on function public.aliasord() to anon, authenticated;
