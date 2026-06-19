import { createInterface } from "readline";
import { commandHandler } from "./utils/commandHandler.js";
import { displayCommands } from "./utils/displayCommands.js";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("Welcome to File Explorer!");
displayCommands();

async function startFileExplorer() {
  while (true) {
    const command = await new Promise((resolve) => {
      rl.question("\nEnter a command: ", (answer) => {
        resolve(answer.trim());
      });
    });

    if (command.toLowerCase() === "exit") {
      console.log("Goodbye!");
      rl.close();
      process.exit(0);
    }

    await commandHandler(command);
  }
}

startFileExplorer().catch((err) => {
  console.error("An error occurred:", err);
  rl.close();
  process.exit(1);
});