// One-off: dump HOC's museumShellProps() for both languages to JSON for the Ai-workshop port.
// Run from the HOC repo:  NODE_OPTIONS="--conditions=react-server" npx tsx ../Ai-workshop/scripts/dump-hoc-museum.mts
import { writeFileSync } from "node:fs";
import { museumShellProps } from "../../HOC/src/lib/museum-shell";

const out: Record<string, unknown> = {};
for (const lang of ["en", "ne"] as const) {
  const props = museumShellProps(lang);
  const { topBar: _topBar, ...rest } = props;
  out[lang] = rest;
}
writeFileSync(
  new URL("../frontend/lib/museum/museum-data.json", import.meta.url),
  JSON.stringify(out),
);
console.log("wrote museum-data.json");
