-- User-table-only subset of 0001_add_keys.sql. Data-preserving.
DO $$ BEGIN
  CREATE TYPE "Role" AS ENUM ('ADMIN', 'STAFF');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE "user"
  ALTER COLUMN "role" TYPE "Role" USING COALESCE("role", 'STAFF')::"Role",
  ALTER COLUMN "role" SET NOT NULL,
  ALTER COLUMN "role" SET DEFAULT 'STAFF';

DO $$ BEGIN
  ALTER TABLE "user" ADD CONSTRAINT "user_email_key" UNIQUE ("email");
EXCEPTION WHEN duplicate_object OR duplicate_table THEN NULL; END $$;
