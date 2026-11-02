-- Repairs a database that was created without primary keys, unique
-- constraints or enum types. Data-preserving: user.role is cast in place
-- rather than dropped and recreated (which is what `prisma db push` would do).

DO $$ BEGIN
  CREATE TYPE "Role" AS ENUM ('ADMIN', 'STAFF');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "BookingStatus" AS ENUM ('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE "user"
  ALTER COLUMN "role" TYPE "Role" USING COALESCE("role", 'STAFF')::"Role",
  ALTER COLUMN "role" SET NOT NULL,
  ALTER COLUMN "role" SET DEFAULT 'STAFF';
