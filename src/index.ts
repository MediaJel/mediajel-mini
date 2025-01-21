import { stdin as input, stdout as output } from 'node:process';
import * as readline from 'node:readline/promises';

import { createCampaignAgent } from './chatbot';

async function main() {
  const agent = await createCampaignAgent(process.env.OPENAI_API_KEY!);
  const rl = readline.createInterface({ input, output });

  console.log('Mediajel Mini CLI - Next Generation Marketing Assistant (type "exit" to quit)');
  console.log("------------------------------------------------");

  while (true) {
    const userInput = await rl.question("\nYou: ");

    if (userInput.toLowerCase() === "exit") {
      break;
    }

    try {
      const result = await agent.chat(userInput);
      console.log("\nAssistant:", result);
    } catch (error) {
      console.error("\nError:", error instanceof Error ? error.message : "An unknown error occurred");
    }
  }

  rl.close();
}

main().catch(console.error);
