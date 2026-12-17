import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", "Lavender-Orange Vanilla Syrup (Libre-inspired, grams): 200 g water, 120 g sugar, 6 g dried lavender buds, 4 g orange zest, 2 g vanilla extract, 1 g citric acid. Simmer water+sugar to dissolve, off heat add lavender and zest, steep 15 min covered, strain, stir in vanilla and citric acid. Use 15 g over ice with 150 g milk or sparkling water — lavender first, orange brightness second, vanilla warmth last, like the perfume's dry-down in a glass." + "\n");
