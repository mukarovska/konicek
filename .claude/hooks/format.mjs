// PostToolUse hook: formats the file Claude just edited (Edit/Write) with Prettier.
// Reads the hook payload from stdin, so it needs no jq and runs the same on macOS, Linux and Windows.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

async function readStdin() {
  let data = "";
  for await (const chunk of process.stdin) data += chunk;
  return data;
}

let payload;
try {
  payload = JSON.parse((await readStdin()) || "{}");
} catch {
  process.exit(0);
}
const rawPath =
  payload.tool_response?.filePath ?? payload.tool_input?.file_path;
if (!rawPath) process.exit(0);

const filePath = path.resolve(projectDir, rawPath);
const relative = path.relative(projectDir, filePath);
// Only files inside this project; node_modules is never formatted.
if (
  relative.startsWith("..") ||
  path.isAbsolute(relative) ||
  relative.split(path.sep).includes("node_modules")
) {
  process.exit(0);
}

const prettier = await import("prettier");
const ignorePath = path.join(projectDir, ".prettierignore");
const info = await prettier.getFileInfo(filePath, {
  ignorePath,
  resolveConfig: true,
});
// Skips files listed in .prettierignore and file types Prettier cannot parse.
if (info.ignored || !info.inferredParser) process.exit(0);

try {
  const source = await readFile(filePath, "utf8");
  const options = (await prettier.resolveConfig(filePath)) ?? {};
  const formatted = await prettier.format(source, {
    ...options,
    filepath: filePath,
  });
  if (formatted !== source) await writeFile(filePath, formatted, "utf8");
} catch (error) {
  console.error(`Prettier nezvládl ${relative}: ${error.message}`);
  process.exit(1);
}
