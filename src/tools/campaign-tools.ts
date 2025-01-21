import { z } from 'zod';

import { DynamicStructuredTool } from '@langchain/core/tools';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createCampaignTool = new DynamicStructuredTool({
  name: "create_campaign",
  description: "Create a new marketing campaign",
  schema: z.object({
    name: z.string().describe("Name of the campaign"),
    description: z.string().optional().describe("Description of the campaign"),
    startDate: z.string().describe("Start date of the campaign (ISO string)"),
    endDate: z.string().describe("End date of the campaign (ISO string)"),
    budget: z.number().describe("Budget for the campaign"),
  }),
  func: async ({ name, description, startDate, endDate, budget }) => {
    const campaign = await prisma.campaign.create({
      data: {
        name,
        description,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        budget,
      },
    });
    return JSON.stringify(campaign);
  },
});

export const updateCampaignTool = new DynamicStructuredTool({
  name: "update_campaign",
  description: "Update an existing campaign",
  schema: z.object({
    id: z.string().describe("ID of the campaign to update"),
    name: z.string().optional().describe("New name of the campaign"),
    description: z.string().optional().describe("New description of the campaign"),
    startDate: z.string().optional().describe("New start date (ISO string)"),
    endDate: z.string().optional().describe("New end date (ISO string)"),
    budget: z.number().optional().describe("New budget for the campaign"),
    status: z.enum(["ACTIVE", "PAUSED", "COMPLETED", "CANCELLED"]).optional().describe("New status of the campaign"),
  }),
  func: async ({ id, ...updates }) => {
    const campaign = await prisma.campaign.update({
      where: { id },
      data: {
        ...updates,
        ...(updates.startDate && { startDate: new Date(updates.startDate) }),
        ...(updates.endDate && { endDate: new Date(updates.endDate) }),
      },
    });
    return JSON.stringify(campaign);
  },
});

export const deleteCampaignTool = new DynamicStructuredTool({
  name: "delete_campaign",
  description: "Delete an existing campaign",
  schema: z.object({
    id: z.string().describe("ID of the campaign to delete"),
  }),
  func: async ({ id }) => {
    await prisma.campaign.delete({
      where: { id },
    });
    return "Campaign deleted successfully";
  },
});

export const getCampaignTool = new DynamicStructuredTool({
  name: "get_campaign",
  description: "Get details of a specific campaign",
  schema: z.object({
    name: z.string().describe("Name of the campaign to retrieve"),
  }),
  func: async ({ name }) => {
    const campaign = await prisma.campaign.findFirst({
      where: { name },
    });

    if (!campaign) {
      return "Campaign not found";
    }

    return JSON.stringify(campaign);
  },
});

export const campaignTools = [
  createCampaignTool,
  updateCampaignTool,
  deleteCampaignTool,
  getCampaignTool,
];
