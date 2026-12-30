-- AlterTable
ALTER TABLE "bookings" ADD COLUMN     "google_event_id" TEXT,
ADD COLUMN     "meet_url" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "bookings_google_event_id_key" ON "bookings"("google_event_id");


-- Not expressible in the Prisma schema. One active booking per start time.
CREATE UNIQUE INDEX "bookings_active_starts_at_key" ON "bookings"("starts_at") WHERE "status" <> 'cancelled';
