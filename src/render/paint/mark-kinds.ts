import type { SettlementTier } from "../layers/settlement-marks.ts";

/** The eight kinds of settlement a painted map tells apart: the engine's own tiers, and a ruin of any of them. */
export type MarkKind = SettlementTier | "ruin";
export type FlaggedKind = "capital" | "seat";
