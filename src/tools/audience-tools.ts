import { z } from 'zod';

import { DynamicStructuredTool } from '@langchain/core/tools';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createAudienceTool = new DynamicStructuredTool({
  name: "create_audience",
  description: "Create a new audience",
  schema: z.object({
    name: z.string().describe("Name of the audience"),
    description: z.string().optional().describe("Description of the audience"),
    ageRange: z.string().optional().describe("Age range of the audience"),
    gender: z.string().optional().describe("Gender of the audience"),
    interests: z.array(z.string()).describe("Interests of the audience"),
  }),
  func: async ({ name, description, ageRange, gender, interests }) => {
    const audience = await prisma.audience.create({
      data: {
        name,
        description,
        ageRange,
        gender,
        interests,
      },
    });
    return JSON.stringify(audience);
  },
});

export const updateAudienceTool = new DynamicStructuredTool({
  name: "update_audience",
  description: "Update an existing audience",
  schema: z.object({
    id: z.string().describe("ID of the audience to update"),
    name: z.string().optional().describe("New name of the audience"),
    description: z.string().optional().describe("New description of the audience"),
    ageRange: z.string().optional().describe("New age range of the audience"),
    gender: z.string().optional().describe("New gender of the audience"),
    interests: z.array(z.string()).optional().describe("New interests of the audience"),
  }),
  func: async ({ id, ...updates }) => {
    const audience = await prisma.audience.update({
      where: { id },
      data: updates,
    });
    return JSON.stringify(audience);
  },
});

export const deleteAudienceTool = new DynamicStructuredTool({
  name: "delete_audience",
  description: "Delete an existing audience",
  schema: z.object({
    id: z.string().describe("ID of the audience to delete"),
  }),
  func: async ({ id }) => {
    await prisma.audience.delete({
      where: { id },
    });
    return "Audience deleted successfully";
  },
});

export const getAudienceTool = new DynamicStructuredTool({
  name: "get_audience",
  description: "Get details of a specific audience",
  schema: z.object({
    id: z.string().describe("ID of the audience to retrieve"),
  }),
  func: async ({ id }) => {
    const audience = await prisma.audience.findUnique({
      where: { id },
    });
    return JSON.stringify(audience);
  },
});

export const addAudienceToCampaignTool = new DynamicStructuredTool({
  name: "add_audience_to_campaign",
  description: "Add an audience to a campaign",
  schema: z.object({
    campaignName: z.string().describe("Name of the campaign to add the audience to"),
    audienceName: z.string().describe("Name of the audience to add to the campaign"),
  }),
  func: async ({ campaignName, audienceName }) => {
    const campaign = await prisma.campaign.findFirst({
      where: {
        name: campaignName,
      },
    });

    console.log("campaign", campaign);

    if (!campaign) {
      return "Campaign not found";
    }

    const audience = await prisma.audience.findFirst({
      where: {
        name: audienceName,
      },
    });

    if (!audience) {
      return "Audience not found";
    }

    const updatedCampaign = await prisma.campaign.update({
      where: { id: campaign.id },
      data: { audiences: { connect: { id: audience.id } } },
    });

    console.log("updatedCampaign", updatedCampaign);

    return "Audience added to campaign successfully";
  },
});

export const audienceTools = [
  createAudienceTool,
  updateAudienceTool,
  deleteAudienceTool,
  getAudienceTool,
  addAudienceToCampaignTool,
];
