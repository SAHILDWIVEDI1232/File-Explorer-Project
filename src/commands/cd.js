import { chdir } from "process";

export async function changeDirectory(path) {
  try {
    chdir(path);
    console.log(`Changed directory to: ${process.cwd()}`);
  } catch (error) {
    throw new Error(`Failed to change directory: ${error.message}`);
  }
}