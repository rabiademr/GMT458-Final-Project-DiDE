-- Creates the five example event types that I defined as supervisor on the deployed site,
-- so that a fresh Docker setup shows the same demo (coloured cluster rings, type filter).
-- Normally a supervisor adds event types in the admin panel; this script is only for testing.
-- Existing types with the same name are left unchanged.
--   docker exec -i dide-db psql -U postgres -d dide_db < performance/demo_event_types.sql
INSERT INTO public.event_type (event_type_name, event_type_name_translations, active, "public_",
                               created_by_name, created_by_role_name, time_dependent)
SELECT v.tr, v.en, true, true, 'demo-seed', 'supervisor', false
  FROM (VALUES ('Kaçak çöp dökümü', 'Illegal dumping'),
               ('Hava kirliliği',   'Air pollution'),
               ('Su kirliliği',     'Water pollution'),
               ('Ağaç kesimi',      'Tree cutting'),
               ('Gürültü kirliliği','Noise pollution')) AS v(tr, en)
 WHERE NOT EXISTS (SELECT 1 FROM public.event_type t WHERE t.event_type_name_translations = v.en);

SELECT event_type_name, event_type_name_translations FROM public.event_type ORDER BY event_type_id;
