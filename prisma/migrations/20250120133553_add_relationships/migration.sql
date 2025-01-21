-- CreateTable
CREATE TABLE "Audience" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "ageRange" TEXT,
    "gender" TEXT,
    "interests" TEXT[],

    CONSTRAINT "Audience_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GeoTarget" (
    "id" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "state" TEXT,
    "city" TEXT,
    "postalCode" TEXT,

    CONSTRAINT "GeoTarget_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CampaignGeoTargets" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CampaignGeoTargets_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CampaignAudiences" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CampaignAudiences_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_CampaignGeoTargets_B_index" ON "_CampaignGeoTargets"("B");

-- CreateIndex
CREATE INDEX "_CampaignAudiences_B_index" ON "_CampaignAudiences"("B");

-- AddForeignKey
ALTER TABLE "_CampaignGeoTargets" ADD CONSTRAINT "_CampaignGeoTargets_A_fkey" FOREIGN KEY ("A") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CampaignGeoTargets" ADD CONSTRAINT "_CampaignGeoTargets_B_fkey" FOREIGN KEY ("B") REFERENCES "GeoTarget"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CampaignAudiences" ADD CONSTRAINT "_CampaignAudiences_A_fkey" FOREIGN KEY ("A") REFERENCES "Audience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CampaignAudiences" ADD CONSTRAINT "_CampaignAudiences_B_fkey" FOREIGN KEY ("B") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
