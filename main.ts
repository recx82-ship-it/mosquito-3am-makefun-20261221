// The Mosquito That Found You at 3 A.M.: One Line.
//
// The mosquito reports like a diner reviewing a booking it made
// itself: it waited behind the headboard until 3:07 a.m., surveyed
// what the duvet covered, and took the left ankle -- the only table
// left open. Time, place in the room and bite spot are all named
// inside the 100-character gate, with the smugness doing the work.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3:07 a.m., behind the headboard: bit your left ankle, the only table your duvet left open.";

const LIMIT = 100;
if (line.length > LIMIT) {
  throw new Error(`Mosquito line is ${line.length} characters; the limit is ${LIMIT}.`);
}
if (line.includes("\n")) {
  throw new Error("Mosquito line must stay on one line.");
}
for (const required of ["3:07 a.m.", "headboard", "left ankle"]) {
  if (!line.includes(required)) {
    throw new Error(`Mosquito line must name the time, room place and bite spot; missing: ${required}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
console.log(line);
