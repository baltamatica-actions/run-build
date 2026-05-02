import fs from "node:fs/promises";
import path from "node:path";
import * as core from "@actions/core";
import {
  emptyToUndefined,
  findBaltamaticaExecutable,
  getLicenseToken,
  parseStartupOptions,
  runBaltamatica,
  withLicenseEnvironment
} from "@baltamatica-actions/common-utils";

export interface RunBuildInputs {
  project?: string;
  tasks?: string;
  buildFile?: string;
  startupOptions?: string;
  additionalArguments?: string;
  workingDirectory?: string;
  logFile?: string;
  executable?: string;
}

export function buildBuildArgs(inputs: RunBuildInputs): string[] {
  const args = [...parseStartupOptions(inputs.startupOptions), "build"];
  args.push(...parseStartupOptions(inputs.tasks));
  if (inputs.project?.trim()) {
    args.push("--project", inputs.project.trim());
  }
  if (inputs.buildFile?.trim()) {
    args.push("--file", inputs.buildFile.trim());
  }
  args.push(...parseStartupOptions(inputs.additionalArguments));
  return args;
}

async function writeLogFile(logFile: string, stdout: string, stderr: string): Promise<string> {
  const resolved = path.resolve(logFile);
  await fs.mkdir(path.dirname(resolved), { recursive: true });
  await fs.writeFile(resolved, `${stdout}${stderr}`, "utf8");
  return resolved;
}

export async function runBuild(inputs: RunBuildInputs): Promise<number> {
  const token = getLicenseToken();
  if (token) {
    core.setSecret(token);
  }

  const executable = emptyToUndefined(inputs.executable) ?? (await findBaltamaticaExecutable());
  const args = buildBuildArgs(inputs);
  const result = await runBaltamatica(executable, args, inputs.workingDirectory || ".", withLicenseEnvironment());

  if (inputs.logFile?.trim()) {
    core.setOutput("log-file", await writeLogFile(inputs.logFile, result.stdout, result.stderr));
  }
  core.setOutput("exit-code", String(result.exitCode));

  if (result.exitCode !== 0) {
    throw new Error(`Baltamatica build failed with exit code ${result.exitCode}.`);
  }

  return result.exitCode;
}
