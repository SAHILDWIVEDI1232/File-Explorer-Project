import { readdir } from "fs/promises";
import { join } from "path";

export async function listFiles(path) {
  try {
    const files = await readdir(path, { withFileTypes: true });
    console.log(`\nContents of ${path}:`);
    console.log("checking type of: ", typeof files)
    files.forEach((file) => {
      const type = file.isDirectory() ? "Directory" : "File";
      console.log(`${file.name.padEnd(30)} [${type}]`);
    });
  } catch (error) {
    throw new Error(`Failed to list directory: ${error.message}`);
  }
}