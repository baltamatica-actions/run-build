import { describe, expect, it } from "vitest";
import { buildBuildArgs } from "./build-command";

describe("run-build argument mapping", () => {
  it("builds default build arguments", () => {
    expect(buildBuildArgs({ project: ".", tasks: "test package", buildFile: "build.balt" })).toEqual([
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
