import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const npm = process.env.npm_execpath;

function ensureInstalled(packageDir, options = []) {
  const manifest = new URL(`../${packageDir}/package.json`, import.meta.url);
  const require = createRequire(manifest);
  const { dependencies, devDependencies } = require("./package.json");
  const packages = Object.keys({ ...dependencies, ...devDependencies });
  const missing = packages.some((name) => {
    try {
      require.resolve(name);
      return false;
    } catch (error) {
      if (error.code !== "MODULE_NOT_FOUND") throw error;
      return true;
    }
  });
  const missingVite = packageDir === "client" &&
    !existsSync(new URL("../client/node_modules/.bin/vite", import.meta.url));
  if (!missing && !missingVite) return;

  console.log(`Installing missing ${packageDir} build dependencies from package-lock.json`);
  execFileSync(process.execPath, [npm, "ci", "--prefix", packageDir, ...options], {
    cwd: root,
    stdio: "inherit"
  });
}

ensureInstalled("client", ["--include=dev"]);
ensureInstalled("server");
