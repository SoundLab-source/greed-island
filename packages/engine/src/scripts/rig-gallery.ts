// `pnpm rig:gallery [id...]`: a picture of the example rig fighters (rig/examples.ts), Margin Call and Flash Crash, each
// in a row of poses from Margin Call's moves (Flash Crash in her own), into runs/rig/gallery.png and flash-crash.png. No IKEMEN or art needed.
import { REPO_ROOT } from "@greed-island/db";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { EXAMPLE_DESIGNS } from "../rig/examples.ts";
import { galleryPng } from "../rig/gallery.ts";
import { showcasePoses } from "../rig/showcase.ts";
import { FLASH_CRASH, FLASH_CRASH_DESIGN } from "../templates/flash-crash.ts";
import { MARGIN_CALL, MARGIN_CALL_DESIGN } from "../templates/margin-call.ts";

const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const rows = [{ id: "margin-call", name: "Margin Call", style: "Broker who boxes", design: MARGIN_CALL_DESIGN }, ...EXAMPLE_DESIGNS].filter((d) => !only.length || only.includes(d.id));
const out = path.join(REPO_ROOT, "runs", "rig", "gallery.png");
await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, galleryPng(rows, showcasePoses(MARGIN_CALL)));
const kicker = path.join(REPO_ROOT, "runs", "rig", "flash-crash.png");
await writeFile(kicker, galleryPng([{ name: "Flash Crash", style: "Day trader who kicks", design: FLASH_CRASH_DESIGN }], showcasePoses(FLASH_CRASH)));
console.log(`${rows.length} fighters: ${path.relative(REPO_ROOT, out)}; Flash Crash in her own moves: ${path.relative(REPO_ROOT, kicker)}`);
