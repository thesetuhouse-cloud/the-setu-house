import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readExecutionProfile } from "./execution-profile.mjs";

const [command, ...args] = process.argv.slice(2);
if (!["dev", "build", "build:vercel"].includes(command)) {
  throw new Error("Expected dev, build, or build:vercel.");
}
const managedLinux = readExecutionProfile() === "managed-linux";

if (command === "build:vercel") {
  process.env.NITRO_PRESET = "vercel";
  process.env.VERCEL = "1";
  const cli = new URL("../node_modules/vite/bin/vite.js", import.meta.url);
  process.argv = [process.execPath, fileURLToPath(cli), "build", ...args];
  await import(cli.href);
} else {
  if (managedLinux && command === "build") {
    const result = spawnSync("bash", [
      fileURLToPath(new URL("./build-verified.sh", import.meta.url)), ...args,
    ], { stdio: "inherit" });
    if (result.error) throw result.error;
    process.exit(result.status ?? 1);
  }

  // Import in this process so the preview owner retains its PID and signals.
  const cli = new URL(managedLinux
    ? "../node_modules/vite/bin/vite.js"
    : "../node_modules/vinext/dist/cli.js", import.meta.url);
  process.argv = [process.execPath, fileURLToPath(cli), command,
    ...(!managedLinux && command === "dev" ? ["--port", "5173"] : []), ...args];
  await import(cli.href);
}
