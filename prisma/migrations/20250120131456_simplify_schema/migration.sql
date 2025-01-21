/*
  Warnings:

  - You are about to drop the column `userId` on the `Campaign` table. All the data in the column will be lost.
  - You are about to drop the `Audience` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `GeoTarget` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_CampaignAudiences` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_CampaignGeoTargets` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Campaign" DROP CONSTRAINT "Campaign_userId_fkey";

-- DropForeignKey
ALTER TABLE "_CampaignAudiences" DROP CONSTRAINT "_CampaignAudiences_A_fkey";

-- DropForeignKey
ALTER TABLE "_CampaignAudiences" DROP CONSTRAINT "_CampaignAudiences_B_fkey";

-- DropForeignKey
ALTER TABLE "_CampaignGeoTargets" DROP CONSTRAINT "_CampaignGeoTargets_A_fkey";

-- DropForeignKey
ALTER TABLE "_CampaignGeoTargets" DROP CONSTRAINT "_CampaignGeoTargets_B_fkey";

-- AlterTable
ALTER TABLE "Campaign" DROP COLUMN "userId";

-- DropTable
DROP TABLE "Audience";

-- DropTable
DROP TABLE "GeoTarget";

-- DropTable
DROP TABLE "User";

-- DropTable
DROP TABLE "_CampaignAudiences";

-- DropTable
DROP TABLE "_CampaignGeoTargets";
