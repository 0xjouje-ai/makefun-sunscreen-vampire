// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Three centuries of RSVPing 'no' to daytime weddings — one bottle of SPF 50, and you're finally dancing at your granddaughter's.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
