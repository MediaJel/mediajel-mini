/*
  Warnings:

  - Added the required column `name` to the `GeoTarget` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "GeoTarget" ADD COLUMN     "name" TEXT NOT NULL;
