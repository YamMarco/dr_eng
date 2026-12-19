-- The ops panel can fix and remove its own payment rows.
GRANT UPDATE, DELETE ON "ops"."ledger" TO ops_app;
