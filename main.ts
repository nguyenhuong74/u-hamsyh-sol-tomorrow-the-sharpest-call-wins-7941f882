import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "SOL closes Dec 5 at $64-$66 as the slide from $72.49 to $68.76 meets thin bids above $62.35 support and sellers keep capping bounces below $70. Invalid above $70.90, today's high, which would break the lower-high sequence.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

function validateForecast(text: string): void {
  if (text.length < 1 || text.length > 300 || text.trim().length === 0) {
    throw new Error(`Forecast must be 1-300 non-whitespace characters, got ${text.length}`);
  }
}

validateForecast(forecast);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), forecast, "utf8");
console.log(`Wrote ${forecast.length} characters to entry.txt`);
