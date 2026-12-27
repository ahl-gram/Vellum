import type { Rule } from "eslint";

const paintLibmClockFree: Rule.RuleModule = { create: () => ({}) };
const paintNoHouseNoise: Rule.RuleModule = { create: () => ({}) };

export default {
  rules: {
    "paint-libm-clock-free": paintLibmClockFree,
    "paint-no-house-noise": paintNoHouseNoise,
  },
};
