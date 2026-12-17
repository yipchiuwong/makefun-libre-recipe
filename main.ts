import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const entry = "Libre-Inspired Kitchen Perfume (30 g bottle, all grams): Top — 0.6 g lavender oil, 0.4 g mandarin oil, 0.3 g blackcurrant bud absolute, 0.2 g petitgrain oil. Heart — 0.5 g orange blossom absolute, 0.4 g jasmine absolute. Base — 0.3 g vanilla absolute, 0.2 g cedarwood oil, 0.1 g ambroxan (ambergris note), 0.5 g musk fragrance oil. Carrier — 26.5 g perfumer's alcohol. Stir the base into the alcohol first, then heart, then top; cap, shake 30 seconds, macerate 14 days in a dark cupboard, shaking daily, then rest 48 hours before use. Safety: patch-test one drop on your inner elbow and wait 24 hours; do not use if it itches or reddens.";
writeFileSync(out + "/entry.txt", entry + "\n");
