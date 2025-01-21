import { z } from 'zod';

import { DynamicStructuredTool } from '@langchain/core/tools';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createGeoTargetTool = new DynamicStructuredTool({
  name: "create_geo_target",
  description: "Create a new geo-target or targeting region",
  schema: z.object({
    name: z.string().describe("Name of the geo-target or targeting region"),
    country: z.string().describe("Country of the geo-target or targeting region"),
    state: z.string().optional().describe("State of the geo-target or targeting region"),
    city: z.string().optional().describe("City of the geo-target or targeting region"),
    postalCode: z.string().optional().describe("Postal code of the geo-target or targeting region"),
  }),
  func: async ({ name, country, state, city, postalCode }) => {
    const geoTarget = await prisma.geoTarget.create({
      data: {
        name,
        country,
        state,
        city,
        postalCode,
      },
    });
    return JSON.stringify(geoTarget);
  },
});

export const updateGeoTargetTool = new DynamicStructuredTool({
  name: "update_geo_target",
  description: "Update an existing geo-target or targeting region",
  schema: z.object({
    id: z.string().describe("ID of the geo-target or targeting region to update"),
    name: z.string().optional().describe("New name of the geo-target or targeting region"),
    country: z.string().optional().describe("New country of the geo-target or targeting region"),
    state: z.string().optional().describe("New state of the geo-target or targeting region"),
    city: z.string().optional().describe("New city of the geo-target or targeting region"),
    postalCode: z.string().optional().describe("New postal code of the geo-target or targeting region"),
  }),
  func: async ({ id, ...updates }) => {
    const geoTarget = await prisma.geoTarget.update({
      where: { id },
      data: updates,
    });
    return JSON.stringify(geoTarget);
  },
});

export const deleteGeoTargetTool = new DynamicStructuredTool({
  name: "delete_geo_target",
  description: "Delete an existing geo-target or targeting region",
  schema: z.object({
    name: z.string().describe("Name of the geo-target or targeting region to delete"),
  }),
  func: async ({ name }) => {
    await prisma.geoTarget.deleteMany({
      where: { name },
    });

    return "geo-target or targeting region deleted successfully";
  },
});

export const getGeoTargetTool = new DynamicStructuredTool({
  name: "get_geo_target",
  description: "Get details of a specific geo-target or targeting region",
  schema: z.object({
    name: z.string().describe("Name of the geo-target or targeting region to retrieve"),
  }),
  func: async ({ name }) => {
    const geoTarget = await prisma.geoTarget.findFirst({
      where: { name },
    });

    if (!geoTarget) {
      return "Geo-target or targeting region not found";
    }

    return JSON.stringify(geoTarget);
  },
});

export const addGeoTargetToCampaignTool = new DynamicStructuredTool({
  name: "add_geo_target_to_campaign",
  description: "Add a geo-target or targeting region to a campaign",
  schema: z.object({
    campaignName: z.string().describe("Name of the campaign to add the geo-target to"),
    geoTargetName: z.string().describe("Name of the geo-target or targeting region to add to the campaign"),
  }),
  func: async ({ campaignName, geoTargetName }) => {
    const campaign = await prisma.campaign.findFirst({
      where: { name: campaignName },
    });

    if (!campaign) {
      return "Campaign not found";
    }

    const geoTarget = await prisma.geoTarget.findFirst({
      where: { name: geoTargetName },
    });

    if (!geoTarget) {
      return "Geo-target or targeting region not found";
    }

    await prisma.campaign.update({
      where: { id: campaign.id },
      data: {
        geographicalTarget: {
          connect: {
            id: geoTarget.id,
          },
        },
      },
    });

    return "Geo-target or targeting region added to campaign successfully";
  },
});

export const geoTargetTools = [
  createGeoTargetTool,
  updateGeoTargetTool,
  deleteGeoTargetTool,
  getGeoTargetTool,
  addGeoTargetToCampaignTool,
];
