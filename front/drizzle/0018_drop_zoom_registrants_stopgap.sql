-- Drops the empty zoom_registrants table recreated by hand to keep the Zoom code on main
-- working until the Daily lessons were merged. Run only once that code is deployed.
DROP TABLE IF EXISTS "zoom_registrants" CASCADE;
