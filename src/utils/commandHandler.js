import { listFiles } from "../commands/list.js";
import { changeDirectory } from "../commands/cd.js";
import { displayFileContent } from "../commands/cat.js";
import { displayCommands } from "./displayCommands.js";

export async function commandHandler(input) {
  const [command, ...args] = input.split(" ");

  try {
    switch (command.toLowerCase()) {
      case "ls":
        await listFiles(args[0] || ".");
        break;
      case "cd":
        if (!args[0]) {
          console.log("Please provide a directory path");
          return;
        }
        await changeDirectory(args[0]);
        break;
      case "cat":
        if (!args[0]) {
          console.log("Please provide a file path");
          return;
        }
        await displayFileContent(args[0]);
        break;
      case "help":
        displayCommands();
        break;
      default:
        console.log('Unknown command. Type "help" to see available commands.');
    }
  } catch (error) {
    console.error(`Error executing command: ${error.message}`);
  }
}