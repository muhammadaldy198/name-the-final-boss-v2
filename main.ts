import { mkdirSync, writeFileSync } from "node:fs";

const name = "Executioner of Death";

if (name.length < 1 || name.length > 60) {
  throw new Error("boss name must be 1-60 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", name, "utf8");
