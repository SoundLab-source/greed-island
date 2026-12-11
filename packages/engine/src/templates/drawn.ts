/**
 * Fighters drawn on the parts guide (rig/parts-sheet.ts): each is one PNG in
 * art/parts/ (committed: our own art) listed in packages/engine/drawn-fighters.json,
 * posed with a rig move set (templates/move-sets.ts: the Brawler's by default,
 * or the Striker's). `pnpm rig:import <drawing.png> --add "Name" [--moves
 * striker]` checks a drawing, copies it in and adds it here and to roster.json.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { rigFighter } from "../rig/fighter.ts";
import { readPartsSheet } from "../rig/parts-sheet.ts";
import { MOVE_SETS, moveSetId, type MoveSetId } from "./move-sets.ts";
import type { TemplateSpec } from "./spec.ts";

export interface DrawnFighterEntry {
  id: string;
  name: string;
  /** From the repo root, e.g. art/parts/hedge-hog.png. */
  file: string;
  sha256: string;
  /** Who drew it. */
  artist: string;
  /** How it fights (default "brawler"). */
  moves?: MoveSetId;
}

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");
export const DRAWN_LIST = path.join(REPO_ROOT, "packages", "engine", "drawn-fighters.json");

/** A drawn fighter from its PNG's bytes, on its move set. */
export function drawnFighter(entry: DrawnFighterEntry, bytes: Uint8Array): TemplateSpec {
  const sha = createHash("sha256").update(bytes).digest("hex");
  if (sha !== entry.sha256) throw new Error(`${entry.file}: checksum ${sha} does not match drawn-fighters.json`);
  const { design, problems } = readPartsSheet(bytes);
  if (problems.length) throw new Error(`${entry.file}: ${problems.join("; ")}`);
  const set = MOVE_SETS[moveSetId(entry.moves)].set;
  // Its specials keep the template's plain names (Margin Call's and Flash Crash's are theirs); the poses and effects are the move set's.
  const moves = Object.fromEntries(Object.entries(set.moves).map(([state, m]) => [state, { poses: m.poses, strike: m.strike }]));
  return rigFighter({ ...set, moves, id: entry.id, name: entry.name, design, outfits: [], credit: `Drawn by ${entry.artist} on the Greed Island parts guide (${entry.file})` });
}

export function loadDrawnFighters(file = DRAWN_LIST): TemplateSpec[] {
  const list = JSON.parse(readFileSync(file, "utf8")) as { fighters: DrawnFighterEntry[] };
  return list.fighters.map((e) => drawnFighter(e, readFileSync(path.join(REPO_ROOT, e.file))));
}
