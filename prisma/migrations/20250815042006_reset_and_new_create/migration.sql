/*
  Warnings:

  - You are about to drop the column `gdcDone` on the `Machine` table. All the data in the column will be lost.
  - You are about to drop the column `plannedInstallDate` on the `Machine` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Machine" DROP COLUMN "gdcDone",
DROP COLUMN "plannedInstallDate";
