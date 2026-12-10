// SPDX-License-Identifier: MIT
// Donut Duel entry: writes one complete donut recipe to /output/entry.txt.
// Deterministic: the output is a fixed string, byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `BROWN-BUTTER GLAZED BRIOCHE DONUTS (makes 12)

DOUGH
500g bread flour, 7g instant yeast, 70g sugar, 8g salt, 240ml warm milk (38C), 2 eggs (100g), 60g soft butter

METHOD
1. Mix flour, yeast, sugar, salt. Add milk and eggs; knead 8 min until smooth and elastic.
2. Knead in butter, a little at a time, until glossy and stretchy, about 6 min. It is ready when a small piece stretches paper-thin without tearing (windowpane test).
3. Cover; rise 75 min at 24C until doubled in size.
4. Roll to 1.5cm thick. Cut 12 rings (8cm cutter, 3cm hole). Rest on a floured tray.
5. Proof 30 min until puffy; a gentle poke springs back slowly. Do not over-proof.
6. Heat 1L neutral oil in a deep pan to 175-180C. Fry 3-4 at a time, 75 sec per side, until deep golden. Drain on a rack.

GLAZE
Brown 40g butter until nutty and amber, 3 min; whisk with 120g icing sugar, 2 tbsp milk, 1 tsp vanilla, pinch salt. Dip warm donuts; glaze should coat thinly and evenly. Set 10 min. Best eaten the same day.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
