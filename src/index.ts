import * as core from "@actions/core";
import { emptyToUndefined } from "@baltamatica-actions/common-utils";
import { runBuild, RunBuildInputs } from "./build-command";

function readInputs(): RunBuildInputs {
  return {
    project: emptyToUndefined(core.getInput("project")) ?? ".",
    tasks: emptyToUndefined(core.getInput("tasks")),
    buildFile: emptyToUndefined(core.getInput("build-file")),
    startupOptions: emptyToUndefined(core.getInput("startup-options")),
    additionalArguments: emptyToUndefined(core.getInput("additional-arguments")),
    workingDirectory: core.getInput("working-directory") || ".",
    logFile: emptyToUndefined(core.getInput("log-file")),
    executable: emptyToUndefined(core.getInput("executable"))
  };
}

async function main(): Promise<void> {
  try {
    await runBuild(readInputs());
  } catch (error) {
    core.setFailed(error instanceof Error ? error.message : String(error));
  }
}

void main();
