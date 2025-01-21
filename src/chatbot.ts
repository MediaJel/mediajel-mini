import fs from 'fs';

import { AIMessage, HumanMessage, SystemMessage } from '@langchain/core/messages';
import { ChatOpenAI } from '@langchain/openai';

import {
    addAudienceToCampaignTool, audienceTools, createAudienceTool, deleteAudienceTool,
    getAudienceTool, updateAudienceTool
} from './tools/audience-tools';
import {
    campaignTools, createCampaignTool, deleteCampaignTool, getCampaignTool, updateCampaignTool
} from './tools/campaign-tools';
import {
    createGeoTargetTool, deleteGeoTargetTool, geoTargetTools, getGeoTargetTool, updateGeoTargetTool
} from './tools/geo-target-tools';

const messages = [
  new SystemMessage(
    "You are a marketing professional with expertise in managing campaigns. Your task is to assist users in creating, updating, and managing marketing campaigns effectively. Use the tools provided to perform actions and provide insightful advice."
  ),
];

const addToMemory = (message: any, type: "user" | "assistant") => {
  if (type === "user") {
    messages.push(new HumanMessage(message));
  } else {
    messages.push(new AIMessage(message));
  }

  fs.appendFileSync("memory.txt", `${type}: ${message}\n`, { flag: "a" });
};

export async function createCampaignAgent(apiKey: string) {
  const llm = new ChatOpenAI({
    modelName: "gpt-4",
    temperature: 0,
    apiKey,
  });

  const llmWithTools = llm.bindTools([...campaignTools, ...audienceTools, ...geoTargetTools]);

  return {
    chat: async (message: string) => {
      addToMemory(message, "user");
      const response = await llmWithTools.invoke([...messages, new HumanMessage(message)]);

      if (response.content) {
        addToMemory(response.content, "assistant");
      }

      //* If there are tool calls, we need to execute them
      if (response.tool_calls && response.tool_calls.length > 0) {
        for (const toolCall of response.tool_calls) {
          //* Find the tool that matches the tool call
          const tool = [...campaignTools, ...audienceTools, ...geoTargetTools].find((t) => t.name === toolCall.name);
          if (tool) {
            //* Execute the tool
            const result = await tool.invoke(toolCall);
            //* Add the result to the memory
            addToMemory(result, "assistant");
          }
        }

        //* Get the response after the tool calls
        const responseWithToolCalls = await llmWithTools.invoke(messages);

        addToMemory(responseWithToolCalls.content, "assistant");

        return responseWithToolCalls.content;
      }

      return response.content;
    },
  };
}
