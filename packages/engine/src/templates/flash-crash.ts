/**
 * House fighter "Flash Crash" (RUSHDOWN): the second rig fighter (rig/,
 * docs/PHASE3.md "Parts, not frames"), and the first on the Striker's numbers
 * and AI. A day trader in a cyan tracksuit and red trainers who kicks the way
 * markets fall: fast and all at once. Three specials of her own: Flash Crash
 * (a spinning side kick that sends a red arrow down the chart), Short
 * Squeeze (a rising kick that shoots straight up, with a green arrow) and
 * Stop Loss (a jumping tornado kick in a white-and-gold swirl).
 *
 * STRIKER_MOVE_SET is her moves as a set any rig fighter can wear, the way
 * BRAWLER_MOVE_SET is Margin Call's: a drawn fighter (templates/drawn.ts)
 * picks one or the other. The crouching punches, low kick and sweep are the
 * Brawler set's poses (the Striker hits on the same frames).
 */
import { arrow, burst, speedLines, swoosh } from "../rig/fx.ts";
import { rigFighter, type RigFighterOptions } from "../rig/fighter.ts";
import { person } from "../rig/kit.ts";
import { STAND, UPRIGHT } from "../rig/moves.ts";
import { FX_FIRST, type Design } from "../rig/parts.ts";
import { blend, type Pose } from "../rig/skeleton.ts";
import { AIR, CROUCH_JAB, CROUCH_STRAIGHT, LOW_KICK, SWEEP } from "./margin-call.ts";
import { RUSHDOWN } from "./rushdown.ts";

/** Effect colours: white and pale (the same slots as Margin Call's, which the shared crouching moves use); red, green and gold. */
export const FC_FX = {
  white: FX_FIRST, pale: FX_FIRST + 1,
  red: FX_FIRST + 2, redDark: FX_FIRST + 3,
  green: FX_FIRST + 4, greenDark: FX_FIRST + 5,
  gold: FX_FIRST + 6, goldLight: FX_FIRST + 7,
  edge: FX_FIRST + 8,
} as const;
const FX_COLORS: Record<number, string> = {
  [FC_FX.white]: "#ffffff", [FC_FX.pale]: "#c9d6ea",
  [FC_FX.red]: "#ff3b4e", [FC_FX.redDark]: "#9c1626",
  [FC_FX.green]: "#3ce07a", [FC_FX.greenDark]: "#147a3c",
  [FC_FX.gold]: "#f2b622", [FC_FX.goldLight]: "#fff0b8",
  [FC_FX.edge]: "#141018",
};
const SPEED = [FC_FX.white, FC_FX.pale];

export const FLASH_CRASH_DESIGN: Design = {
  materials: { skin: "#c88a62", hair: "#1e1414", eye: "#141018", track: "#1fb4c8", stripe: "#f4f4f0", band: "#e8323e", tape: "#ecebe4", shoes: "#e8323e" },
  ...person({
    bulk: 0.92,
    hair: "bun",
    top: "track",
    sleeves: "track",
    legs: "track",
    shoes: "shoes",
    extra: {
      // A red headband, the jacket's zip and white stripes down the arms and legs.
      head: [{ kind: "poly", material: "band", points: [[23, -13], [27, -12.5], [28, 14], [24, 14.5]] }],
      torso: [{ kind: "poly", material: "stripe", flat: true, points: [[56, 13], [14, 13], [14, 11], [56, 11]] }],
      upperArmF: [{ kind: "capsule", material: "stripe", u0: 2, u1: 37, r0: 1.6, r1: 1.4, v: -6.5 }],
      upperArmB: [{ kind: "capsule", material: "stripe", u0: 2, u1: 37, r0: 1.6, r1: 1.4, v: -6.5 }],
      foreArmF: [{ kind: "capsule", material: "tape", u0: 29, u1: 34, r0: 5.6, r1: 5.4 }],
      foreArmB: [{ kind: "capsule", material: "tape", u0: 29, u1: 34, r0: 5.6, r1: 5.4 }],
      thighF: [{ kind: "capsule", material: "stripe", u0: 2, u1: 49, r0: 1.7, r1: 1.5, v: -9 }],
      thighB: [{ kind: "capsule", material: "stripe", u0: 2, u1: 49, r0: 1.7, r1: 1.5, v: -9 }],
      shinF: [{ kind: "capsule", material: "stripe", u0: 0, u1: 44, r0: 1.5, r1: 1.4, v: -7 }],
      shinB: [{ kind: "capsule", material: "stripe", u0: 0, u1: 44, r0: 1.5, r1: 1.4, v: -7 }],
    },
  }),
};

// ---- Poses -------------------------------------------------------------------------------------------------------

/** Her stance stays the shared one; kickers' moves start from it. */
const S = STAND;
const pose = (p: Pose): Pose => ({ ...S, ...p });
const fx = (p: Pose, ...draws: NonNullable<Pose["fx"]>): Pose => ({ ...p, fx: draws });

/** The kicking knee drawn up, hands up. */
const CHAMBER = pose({ lean: 4, head: -4, armF: [50, 110], armB: [30, 116], legF: [96, -118, 40], legB: [-8, -10] });

// Quick Kick: a fast front snap to the body.
const QK_OUT = pose({ x: 14, lean: -10, head: 2, armF: [44, 112], armB: [10, 90], legF: [84, -4, 60], legB: [-10, -6] });
const QUICK_KICK = [blend(S, CHAMBER, 0.5), CHAMBER, blend(CHAMBER, QK_OUT, 0.5), QK_OUT, fx(QK_OUT, speedLines("footF", 22, SPEED)), blend(QK_OUT, S, 0.6)];

// Side Kick: turned side on, the heel driven straight out.
const SK_CHAMBER = pose({ lean: -10, head: 8, armF: [40, 120], armB: [-20, 60], legF: [100, -128, 70], legB: [-6, -8] });
const SK_OUT = pose({ x: 44, lean: -34, head: 22, armF: [30, 110], armB: [-40, 50], legF: [98, 0, 85], legB: [-12, -4] });
const SIDE_KICK = [blend(S, SK_CHAMBER, 0.5), SK_CHAMBER, blend(SK_CHAMBER, SK_OUT, 0.55), SK_OUT, fx(SK_OUT, speedLines("footF", 30, SPEED, 8)), SK_CHAMBER, blend(SK_CHAMBER, S, 0.5)];

// Snap Kick: a quick high kick, flicked up from the hip.
const SN_OUT = pose({ x: 30, lean: -30, head: 18, armF: [58, 96], armB: [-20, 60], legF: [118, -8, 40], legB: [-8, -2] });
const SNAP_KICK = [CHAMBER, blend(CHAMBER, SN_OUT, 0.6), SN_OUT, fx(SN_OUT, swoosh("thighF", -10, 34, SPEED, 4, 50)), blend(SN_OUT, S, 0.5), S];

// Roundhouse: pivoting on the back foot, the shin swung round to the head.
const RH_TURN = pose({ lean: 18, head: -6, armF: [70, 80], armB: [10, 120], legF: [70, -90, 50], legB: [-14, -8] });
const RH_OUT = pose({ x: 42, lean: -40, head: 24, armF: [70, 60], armB: [-50, 40], legF: [112, -6, 60], legB: [-10, -2] });
const ROUNDHOUSE = [
  blend(S, RH_TURN, 0.5), RH_TURN, blend(RH_TURN, RH_OUT, 0.5), RH_OUT, fx(RH_OUT, swoosh("thighF", -40, 40, SPEED, 6, 54)),
  blend(RH_OUT, RH_TURN, 0.5), blend(RH_TURN, S, 0.5), S,
];

// Air Kick: a quick knee-then-foot jab down and forward.
const AK_OUT: Pose = { ...AIR, x: 20, lean: -6, head: 4, armF: [70, 100], armB: [30, 70], legF: [70, 0, 50], legB: [60, -130] };
const AIR_KICK = [AK_OUT, fx(AK_OUT, speedLines("footF", 20, SPEED)), blend(AK_OUT, AIR, 0.4), blend(AK_OUT, AIR, 0.75), AIR];

// Flying Kick: tucked, then one leg driven out like a spear.
const FK_TUCK: Pose = { ...AIR, legF: [100, -130, 50], legB: [80, -130] };
const FK_OUT: Pose = { ...AIR, x: 52, lean: -18, head: 10, armF: [90, 80], armB: [10, 50], legF: [66, 0, 70], legB: [76, -140] };
const FLYING_KICK = [FK_TUCK, blend(FK_TUCK, FK_OUT, 0.5), FK_OUT, fx(FK_OUT, speedLines("footF", 32, SPEED, 8)), blend(FK_OUT, AIR, 0.5)];

// Flash Crash: a turn, a step, and a spinning side kick that sends a red arrow down the chart.
const FC_TURN = pose({ x: 4, lean: 30, head: -6, armF: [10, 60], armB: [60, 80], legF: [30, -40], legB: [-20, -20] });
const FC_SPIN = pose({ x: 12, lean: 40, head: 16, armF: [-20, 50], armB: [80, 40], legF: [14, -24], legB: [-30, -20] });
const FC_OUT = pose({ x: 40, lean: -36, head: 24, armF: [20, 100], armB: [-50, 40], legF: [100, 0, 85], legB: [-12, -4] });
const red = [FC_FX.red, FC_FX.redDark];
const FLASH_CRASH_KICK = [
  FC_TURN, blend(FC_TURN, FC_SPIN, 0.5), FC_SPIN, fx(SK_CHAMBER, swoosh("thighB", 200, 120, red, 5, 40)),
  fx(FC_OUT, speedLines("footF", 50, red, 9), burst("footF", 22, [FC_FX.white, FC_FX.red])),
  fx(FC_OUT, speedLines("footF", 40, red, 9), arrow("footF", 4, -40, "down", FC_FX.red, FC_FX.edge, 3)),
  blend(FC_OUT, SK_CHAMBER, 0.5), blend(SK_CHAMBER, S, 0.5),
];

// Short Squeeze: dropped low, then a rising kick straight up, a green arrow with it.
const DC_LOW = pose({ lean: 34, head: -14, armF: [40, 90], armB: [20, 100], legF: [80, -122], legB: [16, -128] });
const DC_UP = pose({ air: 26, x: 10, lean: -26, head: 22, armF: [30, 80], armB: [-40, 40], legF: [150, -4, 40], legB: [-6, -40, 40] });
const green = [FC_FX.green, FC_FX.greenDark];
const SHORT_SQUEEZE = [
  DC_LOW, blend(DC_LOW, DC_UP, 0.55), fx(DC_UP, swoosh("thighF", -20, 80, green, 6, 50)),
  fx({ ...DC_UP, air: 34 }, arrow("footF", 26, 14, "up", FC_FX.green, FC_FX.edge, 3)),
  fx({ ...DC_UP, air: 22, legF: [130, -10, 40] }, arrow("footF", 24, 6, "up", FC_FX.green, FC_FX.edge, 3)), blend(DC_UP, S, 0.6),
];

// Stop Loss: a jumping tornado kick, the back leg whipped round in a white-and-gold swirl.
const SL_TURN = pose({ lean: 26, head: -10, armF: [30, 60], armB: [80, 60], legF: [40, -60], legB: [-20, -20] });
const SL_AIR = pose({ air: 18, x: 10, lean: 46, head: 12, armF: [-30, 40], armB: [110, 20], legF: [40, -90], legB: [-50, -20, 60] });
const SL_OUT = pose({ air: 20, x: 36, lean: -34, head: 18, armF: [-40, 60], armB: [40, 60], legF: [20, -70], legB: [116, -4, 50] });
const goldSwirl = (from: number, to: number) => swoosh("thighB", from, to, [FC_FX.goldLight, FC_FX.gold], 6, 56);
const STOP_LOSS = [
  SL_TURN, fx(SL_AIR, swoosh("thighB", -120, -60, [FC_FX.white, FC_FX.pale], 4, 50)), fx(blend(SL_AIR, SL_OUT, 0.5), goldSwirl(-90, -20)),
  fx(SL_OUT, goldSwirl(-80, 30)), fx(SL_OUT, goldSwirl(-40, 34), burst("footB", 18, [FC_FX.white, FC_FX.gold])),
  blend(SL_OUT, S, 0.45), blend(SL_OUT, S, 0.8),
];

// Intro: a hamstring stretch, a bounce on her toes, then up into the stance.
const STRETCH = pose({ ...UPRIGHT, lean: 40, head: 6, armF: [60, 20, 0], armB: [50, 20, 0], legF: [34, 0, 60], legB: [-16, -6], open: { F: true, B: true } });
const BOUNCE = pose({ ...S, air: 6, legF: [24, -20, 20], legB: [-18, -10, 20] });
const INTRO_POSES = [UPRIGHT, blend(UPRIGHT, STRETCH, 0.5), STRETCH, blend(STRETCH, UPRIGHT, 0.5), S, BOUNCE, S, BOUNCE, S];

// Taunt: a show-off kick held high, then dropped.
const HOLD = pose({ x: 10, lean: -34, head: 18, armF: [80, 30, 20], armB: [-30, 40], legF: [150, -2, 50], legB: [-6, -2], open: { F: true } });
const TAUNT_POSES = [CHAMBER, blend(CHAMBER, HOLD, 0.5), HOLD, HOLD, blend(HOLD, S, 0.5)];

// Wins: a fist pump, then both arms up; and the crane stance, a green arrow over her.
const PUMP_DOWN = pose({ ...UPRIGHT, head: 6, armF: [40, 140], armB: [-6, 12] });
const ARMS_UP = pose({ ...UPRIGHT, lean: -6, head: -14, armF: [170, 10], armB: [160, 14] });
const WIN_PUMP = [UPRIGHT, PUMP_DOWN, blend(PUMP_DOWN, ARMS_UP, 0.5), ARMS_UP];
const CRANE = pose({ ...UPRIGHT, head: -4, armF: [150, 30, 20], armB: [140, 40, 20], legF: [90, -120, 50], legB: [-2, 0], open: { F: true, B: true } });
const WIN_CRANE = [UPRIGHT, blend(UPRIGHT, CRANE, 0.5), CRANE, fx(CRANE, arrow("head", 2, -30, "up", FC_FX.green, FC_FX.edge, 3))];

/**
 * Her moves as a set any rig fighter on the Striker's numbers can use (a fighter drawn on the parts guide, say):
 * the poses, her effects, intro, taunt and win poses.
 */
export const STRIKER_MOVE_SET = {
  base: RUSHDOWN,
  fx: FX_COLORS,
  moves: {
    200: { poses: QUICK_KICK, strike: ["shinF", "footF"] },
    210: { poses: SIDE_KICK, strike: ["shinF", "footF"] },
    230: { poses: SNAP_KICK, strike: ["shinF", "footF"] },
    240: { poses: ROUNDHOUSE, strike: ["shinF", "footF"] },
    400: { poses: CROUCH_JAB, strike: ["foreArmF", "handF"] },
    410: { poses: CROUCH_STRAIGHT, strike: ["foreArmF", "handF"] },
    430: { poses: LOW_KICK, strike: ["shinF", "footF"] },
    440: { poses: SWEEP, strike: ["shinF", "footF"] },
    600: { poses: AIR_KICK, strike: ["shinF", "footF"] },
    630: { poses: FLYING_KICK, strike: ["shinF", "footF"] },
    1000: { name: "Flash Crash", poses: FLASH_CRASH_KICK, strike: ["shinF", "footF"] },
    1100: { name: "Short Squeeze", poses: SHORT_SQUEEZE, strike: ["shinF", "footF"] },
    1200: { name: "Stop Loss", poses: STOP_LOSS, strike: ["shinB", "footB"] },
  },
  intro: { poses: INTRO_POSES, ticks: [6, 6, 24, 6, 4, 4, 4, 4, 10], comment: "intro: a stretch, then bouncing on her toes" },
  taunt: { poses: TAUNT_POSES, ticks: [4, 4, 12, 12, 5], comment: "taunt: a kick held high" },
  wins: [
    { poses: WIN_PUMP, ticks: [6, 10, 5, 60], comment: "win: fist pump, then both arms up" },
    { poses: WIN_CRANE, ticks: [6, 6, 20, 60], comment: "win: the crane stance, a green arrow over her" },
  ],
} satisfies Pick<RigFighterOptions, "base" | "fx" | "moves" | "intro" | "taunt" | "wins">;

export const FLASH_CRASH = rigFighter({
  ...STRIKER_MOVE_SET,
  id: "gi-flash-crash",
  name: "Flash Crash",
  design: FLASH_CRASH_DESIGN,
  outfits: [
    { name: "Circuit Breaker", materials: { track: "#2a2a30", stripe: "#f2c230", band: "#f2c230", shoes: "#f2c230" } },
    { name: "Red Day", materials: { track: "#c42a36", stripe: "#f4f4f0", band: "#f4f4f0", shoes: "#f4f4f0" } },
    { name: "Green Day", materials: { track: "#2f9a52", stripe: "#f4f4f0", band: "#1e1414", shoes: "#1e1414", hair: "#6b3a22" } },
  ],
  credit: "Drawn in code by Greed Island (rig/): an original character, no outside art",
});
