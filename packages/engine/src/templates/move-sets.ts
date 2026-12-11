/**
 * The rig's move sets (a fighter's poses for an archetype template's attacks,
 * its effects, intro, taunt and win poses), by name, so a fighter drawn on the
 * parts guide (templates/drawn.ts) can pick how it fights.
 */
import type { RigFighterOptions } from "../rig/fighter.ts";
import type { TemplateSpec } from "./spec.ts";
import { STRIKER_MOVE_SET, FLASH_CRASH } from "./flash-crash.ts";
import { BRAWLER_MOVE_SET, MARGIN_CALL } from "./margin-call.ts";

export type MoveSet = Pick<RigFighterOptions, "base" | "fx" | "moves" | "intro" | "taunt" | "wins">;

export const MOVE_SETS = {
  /** Margin Call's: a boxer on the Brawler's numbers (ALL_ROUNDER). */
  brawler: { label: "the Brawler's", set: BRAWLER_MOVE_SET as MoveSet, example: MARGIN_CALL as TemplateSpec & { rig: NonNullable<typeof MARGIN_CALL.rig> } },
  /** Flash Crash's: a kicker on the Striker's numbers (RUSHDOWN). */
  striker: { label: "the Striker's", set: STRIKER_MOVE_SET as MoveSet, example: FLASH_CRASH as TemplateSpec & { rig: NonNullable<typeof FLASH_CRASH.rig> } },
} as const;

export type MoveSetId = keyof typeof MOVE_SETS;

export function moveSetId(name: string | undefined): MoveSetId {
  const id = (name ?? "brawler").toLowerCase();
  if (!(id in MOVE_SETS)) throw new Error(`unknown move set "${name}": ${Object.keys(MOVE_SETS).join(" or ")}`);
  return id as MoveSetId;
}
