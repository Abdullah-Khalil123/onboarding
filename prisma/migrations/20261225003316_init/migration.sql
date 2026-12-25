-- CreateEnum
CREATE TYPE "lead_step" AS ENUM ('contact', 'need', 'plan', 'usage', 'timing', 'source', 'completed');

-- CreateEnum
CREATE TYPE "lead_status" AS ENUM ('new', 'booked', 'follow_up', 'won', 'lost');

-- CreateEnum
CREATE TYPE "booking_status" AS ENUM ('requested', 'confirmed', 'cancelled');

-- CreateTable
CREATE TABLE "leads" (
    "id" UUID NOT NULL,
    "token_hash" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "sms_consent" BOOLEAN NOT NULL DEFAULT false,
    "sms_consent_at" TIMESTAMPTZ(3),
    "need" TEXT,
    "need_details" TEXT,
    "highlevel_plan" TEXT,
    "highlevel_usage" TEXT,
    "start_time" TEXT,
    "source" TEXT,
    "last_step" "lead_step" NOT NULL DEFAULT 'contact',
    "completed_at" TIMESTAMPTZ(3),
    "status" "lead_status" NOT NULL DEFAULT 'new',
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bookings" (
    "id" UUID NOT NULL,
    "lead_id" UUID NOT NULL,
    "starts_at" TIMESTAMPTZ(3) NOT NULL,
    "ends_at" TIMESTAMPTZ(3) NOT NULL,
    "time_zone" TEXT NOT NULL,
    "status" "booking_status" NOT NULL DEFAULT 'requested',
    "attendance_confirmed" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bookings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "leads_token_hash_key" ON "leads"("token_hash");

-- CreateIndex
CREATE INDEX "leads_created_at_idx" ON "leads"("created_at");

-- CreateIndex
CREATE INDEX "leads_status_created_at_idx" ON "leads"("status", "created_at");

-- CreateIndex
CREATE INDEX "leads_email_idx" ON "leads"("email");

-- CreateIndex
CREATE UNIQUE INDEX "bookings_lead_id_key" ON "bookings"("lead_id");

-- CreateIndex
CREATE INDEX "bookings_status_starts_at_idx" ON "bookings"("status", "starts_at");

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_lead_id_fkey" FOREIGN KEY ("lead_id") REFERENCES "leads"("id") ON DELETE CASCADE ON UPDATE CASCADE;
