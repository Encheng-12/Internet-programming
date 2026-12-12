/*
  Warnings:

  - You are about to drop the `_BookingToEvent` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `eventId` to the `Booking` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_BookingToEvent" DROP CONSTRAINT "_BookingToEvent_A_fkey";

-- DropForeignKey
ALTER TABLE "_BookingToEvent" DROP CONSTRAINT "_BookingToEvent_B_fkey";

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "eventId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "_BookingToEvent";

-- CreateIndex
CREATE INDEX "Booking_eventId_idx" ON "Booking"("eventId");

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;
