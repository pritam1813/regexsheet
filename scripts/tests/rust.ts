import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { rustRecipes, rustRegexCategories } from "../../src/data/rustRegex";
import { requireCLI, report } from "./utils";

requireCLI("Rust", "cargo --version");
const cwd = mkdtempSync(join(tmpdir(), "regexsheet-rust-"));

try {
  mkdirSync(join(cwd, "src", "bin"), { recursive: true });
  writeFileSync(join(cwd, "Cargo.toml"), `[package]
name = "regexsheet-tests"
version = "0.0.0"
edition = "2021"

[dependencies]
regex = "1"
`);

  const checks = rustRegexCategories.flatMap((category) =>
    category.entries.map(({ syntax, example }) => {
      const [expression, expected] = example?.split(" → ") ?? [];
      if (!expression || !expected) throw new Error(`Missing Rust example for ${syntax}`);
      return `assert_eq!(format!("{:?}", ${expression}), ${JSON.stringify(expected)});`;
    }),
  );

  writeFileSync(join(cwd, "src", "bin", "table_checks.rs"), `use regex::Regex;
fn main() -> Result<(), regex::Error> {
    ${checks.join("\n    ")}
    assert!(Regex::new(r"(?=cat)").is_err());
    Ok(())
}
`);
  for (const recipe of rustRecipes) {
    writeFileSync(join(cwd, "src", "bin", recipe.id + ".rs"), recipe.code);
  }

  execFileSync("cargo", ["build", "--quiet", "--bins", "--target-dir", "target"], { cwd, stdio: "inherit" });
  function run(name: string) {
    const exe = name + (process.platform === "win32" ? ".exe" : "");
    return execFileSync(join(cwd, "target", "debug", exe), [], { encoding: "utf8" })
      .replace(/\r\n/g, "\n").trimEnd();
  }
  run("table_checks");
  for (const recipe of rustRecipes) {
    const actual = run(recipe.id);
    if (actual !== recipe.output) {
      throw new Error(`${recipe.id}: expected ${recipe.output}, got ${actual}`);
    }
  }
  report("Rust", checks.length + 1 + rustRecipes.length, 0);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
