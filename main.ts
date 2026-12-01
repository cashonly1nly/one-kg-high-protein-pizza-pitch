// one-kg-high-protein-pizza-pitch — writes the pitch to /output/entry.txt.
// Node 22, standard library only, fully deterministic.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One kilo of pizza, about 145 g of protein — and it still tastes like pizza. " +
  "The crust is 250 g of Greek yogurt kneaded with 250 g of bread flour: crisp outside, " +
  "chewy inside, no protein powder in sight. " +
  "Spread 120 g of garlicky passata with oregano, then 150 g of mozzarella that bubbles and browns. " +
  "Top with 150 g of sliced chicken breast and 60 g of turkey pepperoni, plus red onion and peppers for bite. " +
  "Bake at 240 °C for 12 minutes on a hot tray. " +
  "A full kilo, about 145 g of protein, and every slice still pulls, drips and disappears. " +
  "Shop-bought everything, one tray, one oven, tonight.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// Runtime guard: the gate requires UTF-8 text of 1–600 characters, not only
// whitespace, and the judge brief requires the protein side to be concrete
// (ingredients + amounts), the eating to be sold (crust, sauce, cheese,
// toppings) and the bake to stay practical for a home oven.
const charCount = [...ENTRY].length;
if (ENTRY.trim().length === 0) {
  throw new Error("guard: entry is empty or only whitespace");
}
if (charCount < 1 || charCount > 600) {
  throw new Error(`guard: entry is ${charCount} characters, outside the 1–600 gate`);
}
const required = [
  "kilo", // subject: a whole kilo of pizza
  "protein", // protein claim
  "250 g of Greek yogurt", // crust ingredient + amount
  "250 g of bread flour", // crust ingredient + amount
  "120 g of garlicky passata", // sauce ingredient + amount
  "150 g of mozzarella", // cheese ingredient + amount
  "150 g of sliced chicken breast", // topping ingredient + amount
  "60 g of turkey pepperoni", // topping ingredient + amount
  "240 °C", // home-oven step
];
for (const fragment of required) {
  if (!ENTRY.includes(fragment)) {
    throw new Error(`guard: entry is missing required element: ${fragment}`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read-back byte-compare: what we wrote must be exactly what is on disk.
const roundTrip = readFileSync(OUTPUT_PATH);
if (!roundTrip.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}

console.log(`wrote ${OUTPUT_PATH} (${[...ENTRY].length} chars)`);
