/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `Clinic` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Clinic_name_idx";

-- DropIndex
DROP INDEX "Doctor_firstName_lastName_idx";

-- DropIndex
DROP INDEX "Service_name_idx";

-- CreateIndex
CREATE UNIQUE INDEX "Clinic_name_key" ON "Clinic"("name");
