import { copyFileSync, existsSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"

const projectRoot = path.dirname(fileURLToPath(import.meta.url))
const exportDirectory = path.join(projectRoot, "out")
const apacheConfig = path.join(projectRoot, "public", ".htaccess")

if (!existsSync(exportDirectory)) {
  throw new Error("Next.js did not create the out/ directory.")
}

copyFileSync(apacheConfig, path.join(exportDirectory, ".htaccess"))
console.log("Apache rules copied to out/.htaccess")
