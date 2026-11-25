import { readFile, writeFile } from "node:fs/promises";
import { argv } from "node:process";

const outputPath = argv[2];

if (!outputPath) {
  throw new Error("GraphQL Codegen output path is required.");
}

const generatedSource = await readFile(outputPath, "utf8");
const exportedIncrementalType = "export type Incremental<T>";
const ambientModuleDeclarations =
  generatedSource.match(/^declare module\s+["'][^"'\r\n]+["']\s*\{/gm) ?? [];

const countOccurrences = (source, value) => source.split(value).length - 1;

// Keep this declaration file ambient by removing the one export that ignores
// noExport. The surrounding checks intentionally fail if Codegen changes shape.
if (countOccurrences(generatedSource, exportedIncrementalType) !== 1) {
  throw new Error(
    `Expected exactly one generated Incremental export in ${outputPath}.`,
  );
}

if (ambientModuleDeclarations.length !== 1) {
  throw new Error(
    `Expected exactly one top-level ambient module in ${outputPath}.`,
  );
}

const fixedSource = generatedSource.replace(
  exportedIncrementalType,
  "type Incremental<T>",
);

if (/^(?:import|export)\s/m.test(fixedSource)) {
  throw new Error(
    `Unexpected top-level import or export remains in ${outputPath}.`,
  );
}

await writeFile(outputPath, fixedSource);
