/** App-wide settings. Tweak here instead of hunting through components. */
export const config = {
  /** How many recommendations are shown (live panel + results). */
  topN: 3,
  /** Max number of "Because you chose …" reasons per gift. */
  maxReasons: 2,
  /** Delay before moving to the next question after clicking an option (ms), so the choice is visible. */
  advanceDelayMs: 250,
  /** Add ?research to the URL to show research tools (e.g. download session log). */
  researchQueryParam: 'research',
} as const;
