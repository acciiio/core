import { readFileSync } from "node:fs";
import { relative, sep } from "node:path";

const METRICS = ["lines", "branches", "functions", "statements"] as const;
interface Counts {
  covered: number;
  total: number;
}
type Coverage = Record<(typeof METRICS)[number], Counts>;
const report: Record<string, Coverage> = JSON.parse(
  readFileSync("coverage/coverage-summary.json", "utf8"),
);

const row = (name: string, files: Coverage[]) => {
  if (!files.length) throw new Error(`Missing coverage for ${name}`);
  const cells = METRICS.map((metric) => {
    const covered = files.reduce((sum, file) => sum + file[metric].covered, 0);
    const total = files.reduce((sum, file) => sum + file[metric].total, 0);
    return total
      ? `${(Math.floor((10000 * covered) / total) / 100).toFixed(2)}% (${covered}/${total})`
      : "—";
  });
  console.log(`| ${name} | ${cells.join(" | ")} |`);
};

console.log("## Package coverage\n");
console.log("| Package | Lines | Branches | Functions | Statements |");
console.log("| --- | ---: | ---: | ---: | ---: |");
for (const name of ["utils", "hooks", "ui"]) {
  const files = Object.entries(report).filter(([file]) =>
    relative(".", file).split(sep).join("/").startsWith(`packages/${name}/src/`),
  );
  row(
    `@acciiio/${name}`,
    files.map(([, coverage]) => coverage),
  );
}
row("**Total**", [report.total]);
