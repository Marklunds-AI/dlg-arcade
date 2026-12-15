-- Kontroll av databasen i Supabase (projektet Begreppsracet).
-- Kör i SQL Editor. Alla rader ska visa ok = true. Rader med ok = false
-- betyder att något från supabase/*.sql saknas eller inte kördes.
-- Läser bara, ändrar inget.

select 'Tabell ArcadeBana finns' as kontroll,
       to_regclass('public."ArcadeBana"') is not null as ok, null::text as detalj
union all
select 'Kolumn ArcadeBana.texter finns',
       exists (select 1 from information_schema.columns
               where table_schema = 'public' and table_name = 'ArcadeBana' and column_name = 'texter'), null
union all
select 'Tabell ArcadeProfil finns', to_regclass('public."ArcadeProfil"') is not null, null
union all
select 'RLS påslagen på ' || t,
       (select relrowsecurity from pg_class where oid = ('public."' || t || '"')::regclass), null
from unnest(array['ArcadeBana', 'ArcadeProfil', 'ArcadeScore', 'Highscore',
                  'SnakeHighscore', 'NastaOrdHighscore', 'PageViews']) as t
union all
select 'Funktion ' || f,
       exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
               where n.nspname = 'public' and p.proname = f), null
from unnest(array['alias_adjektiv', 'alias_djur', 'aliasord', 'ar_larare', 'ar_skolkonto',
                  'hamta_bana', 'mina_banor', 'radera_mina_resultat',
                  'satt_alias_pa_resultat', 'valj_alias', 'arcadebana_uppdaterad']) as f
union all
select 'Policy "Alla läser inloggade resultat" på ' || t,
       exists (select 1 from pg_policies where schemaname = 'public' and tablename = t
               and policyname = 'Alla läser inloggade resultat'), null
from unnest(array['ArcadeScore', 'Highscore', 'SnakeHighscore', 'NastaOrdHighscore']) as t
union all
select 'Policy "Skolkonton sparar sina resultat" på ' || t,
       exists (select 1 from pg_policies where schemaname = 'public' and tablename = t
               and policyname = 'Skolkonton sparar sina resultat'), null
from unnest(array['ArcadeScore', 'Highscore', 'SnakeHighscore', 'NastaOrdHighscore']) as t
union all
select 'Gamla öppna policyer borta på ' || t,
       not exists (select 1 from pg_policies where schemaname = 'public' and tablename = t
                   and policyname in ('Alla kan spara resultat', 'Alla kan läsa')), null
from unnest(array['ArcadeScore', 'Highscore', 'SnakeHighscore', 'NastaOrdHighscore']) as t
union all
select 'Anonyma besökare kan inte skriva i ' || t,
       not has_any_column_privilege('anon', 'public."' || t || '"', 'INSERT'), null
from unnest(array['ArcadeScore', 'Highscore', 'SnakeHighscore', 'NastaOrdHighscore']) as t
union all
select 'Anonyma besökare kan inte läsa user_id i ' || t,
       not has_column_privilege('anon', 'public."' || t || '"', 'user_id', 'SELECT'), null
from unnest(array['ArcadeScore', 'Highscore', 'SnakeHighscore', 'NastaOrdHighscore']) as t
union all
select 'Anonyma besökare kan inte läsa agare i ArcadeBana',
       not has_column_privilege('anon', 'public."ArcadeBana"', 'agare', 'SELECT'), null
union all
select 'Antal rader i ' || t, null,
       (xpath('/row/c/text()', query_to_xml(format('select count(*) as c from public.%I', t), false, true, '')))[1]::text
from unnest(array['ArcadeBana', 'ArcadeProfil', 'ArcadeScore', 'Highscore',
                  'SnakeHighscore', 'NastaOrdHighscore']) as t;
