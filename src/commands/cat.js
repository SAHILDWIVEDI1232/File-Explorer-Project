import { readFile } from "fs/promises";

export async function displayFileContent(filePath) {
  try {
    const content = await readFile(filePath, "utf8");
    console.log("\nFile content:");
    console.log("----------------------------------------");
    console.log(content);
    console.log("----------------------------------------");
  } catch (error) {
    throw new Error(`Failed to read file: ${error.message}`);
  }
}