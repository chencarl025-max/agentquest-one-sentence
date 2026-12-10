import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Give each agent on a 7-day check-in streak one giftable badge that mints only when the invited Agent ID holder checks in for 3 straight days, so every streak creates a new minter who must return daily.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
