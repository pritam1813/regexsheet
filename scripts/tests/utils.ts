import { execSync } from "child_process";

export function hasCLI(command: string): boolean {
  try {
    execSync(`${command}`, { stdio: "ignore", shell: true });
    return true;
  } catch (e) {
    return false;
  }
}

export function requireCLI(label: string, commands: string | string[]): string {
  const list = Array.isArray(commands) ? commands : [commands];
  for (const cmd of list) {
    if (hasCLI(cmd)) return cmd.split(" ")[0];
  }
  if (process.env.CI) {
    console.error(`  ❌ ${label} CLI not found in CI environment.`);
    process.exit(1);
  }
  console.log(`  ⚠️ ${label} CLI not found, skipping (local environment).`);
  process.exit(0);
}

export function report(lang: string, passed: number, failed: number) {
  console.log(`\n--- ${lang} Results ---`);
  console.log(`✅ Passed: ${passed}`);
  if (failed > 0) console.log(`❌ Failed: ${failed}`);
}

export function escapeForCode(syntax: string): string {
  return syntax.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}
