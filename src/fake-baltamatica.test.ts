import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { runBuild } from "./build-command";

async function createFakeCli(): Promise<string> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "baltamatica-run-build-"));
  const script = path.join(dir, "fake-baltamatica.mjs");
  await fs.writeFile(
    script,
    [
      "import fs from 'node:fs';",
      "const args = process.argv.slice(2);",
      "const marker = process.env.BALTAMATICA_FAKE_ARGS_FILE;",
      "if (marker) fs.writeFileSync(marker, JSON.stringify(args));",
      "console.log('fake build ok');"
    ].join("\n"),
    "utf8"
  );
  return script;
}

describe("run-build E2E", () => {
  it("passes build tasks and build file arguments to the executable", async () => {
    const fakeCli = await createFakeCli();
    const marker = path.join(path.dirname(fakeCli), "args.json");
    process.env.BALTAMATICA_FAKE_ARGS_FILE = marker;

    await runBuild({
      executable: process.execPath,
      startupOptions: JSON.stringify(fakeCli),
      project: ".",
      tasks: "test package",
      buildFile: "build.balt"
    });

    const args = JSON.parse(await fs.readFile(marker, "utf8")) as string[];
    expect(args).toEqual([
      "build",
      "test",
      "package",
      "--project",
      ".",
      "--file",
      "build.balt"
    ]);
  });
});
