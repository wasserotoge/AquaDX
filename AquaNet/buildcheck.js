import { existsSync, readFileSync } from "fs"

if (!existsSync(".env")) {
  console.error("  I did not see .env being here. You sure it was there?")
  console.error("  Copy .env.example to .env, edit .env, and try again.\n")
  process.exit(1)
}

// Parse the .env just enough to sanity-check the host settings
const env = Object.fromEntries(readFileSync(".env", "utf-8").split("\n")
  .map(line => line.trim())
  .filter(line => line && !line.startsWith("#") && line.includes("="))
  .map(line => {
    const i = line.indexOf("=")
    return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^["']|["']$/g, "")]
  }))

const host = env.VITE_AQUA_HOST
if (!host) {
  console.error("  VITE_AQUA_HOST is not set in .env.")
  console.error("  Set it to your AquaDX instance's URL, e.g. http://192.168.100.11\n")
  process.exit(1)
}

if (!/^[a-z][a-z0-9+\-.]*:\/\//i.test(host) && !host.startsWith("/")) {
  console.warn(`  VITE_AQUA_HOST ("${host}") has no protocol, assuming the same protocol as AquaNet.`)
  console.warn("  Write it out in full to be safe, e.g. http://192.168.100.11\n")
}

process.exit(0)
