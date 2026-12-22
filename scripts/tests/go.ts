import { execSync } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { goRegexCategories, goRecipes } from "../../src/data/goRegex";
import { hasCLI, report } from "./utils";

console.log("Testing Go...");
if (!hasCLI("go version")) {
  console.log("  ⚠️ Go CLI not found, skipping.");
  process.exit(0);
}

const tempDir = path.join(process.cwd(), "temp_regex_tests", "go_test");
fs.mkdirSync(tempDir, { recursive: true });

let passed = 0;
let failed = 0;

function runGoFile(filePath: string): string {
  return execSync(`go run "${filePath}"`, {
    encoding: "utf-8",
    stdio: ["ignore", "pipe", "pipe"],
  });
}

try {
  // 1. Test all goRegexCategories entries (examples + RE2 compilation checks)
  const checks: string[] = [];

  for (const cat of goRegexCategories) {
    for (const entry of cat.entries) {
      const label = JSON.stringify(entry.syntax);

      // Explicitly verify documented unsupported RE2 syntax fails to compile
      if (entry.syntax.includes("(?=...)")) {
        for (const bad of ["(?=a)", "(?!a)", "(?<=a)", "(?<!a)"]) {
          checks.push(
            `expectCompileError(${JSON.stringify(bad)}, ${label})`,
          );
        }
      } else if (entry.syntax === "(word)\\1") {
        checks.push(`expectCompileError("(word)\\\\1", ${label})`);
      } else if (entry.syntax.includes("(?i)")) {
        for (const flagPat of ["(?i)go", "(?m)^go$", "(?s)a.b", "(?U)a+"]) {
          checks.push(
            `expectCompileOk(${JSON.stringify(flagPat)}, ${label})`,
          );
        }
      }

      // If entry has an executable Go example, evaluate it and assert expected output if present
      if (entry.example) {
        const arrowIdx = entry.example.indexOf("→");
        if (arrowIdx !== -1) {
          const expr = entry.example.slice(0, arrowIdx).trim();
          const expectedRaw = entry.example.slice(arrowIdx + 1).trim();
          // Strip outer quotes if example wrote → "42"
          const expected =
            expectedRaw.startsWith('"') && expectedRaw.endsWith('"')
              ? expectedRaw.slice(1, -1)
              : expectedRaw;
          checks.push(
            `expectValue(${label}, fmt.Sprint(${expr}), ${JSON.stringify(expected)})`,
          );
        } else {
          checks.push(`expectNoPanic(${label}, func() { _ = ${entry.example} })`);
        }
      }
    }
  }

  const entriesTestPath = path.join(tempDir, "entries.go");
  const goCode = `package main

import (
	"fmt"
	"os"
	"regexp"
)

var passed = 0
var failed = 0

func expectCompileOk(pat string, label string) {
	if _, err := regexp.Compile(pat); err != nil {
		fmt.Printf("FAIL: %s (compile %q) -> %v\\n", label, pat, err)
		failed++
		return
	}
	passed++
}

func expectCompileError(pat string, label string) {
	if _, err := regexp.Compile(pat); err == nil {
		fmt.Printf("FAIL: %s (expected RE2 error for %q, but compiled)\\n", label, pat)
		failed++
		return
	}
	passed++
}

func expectValue(label string, actual string, expected string) {
	if actual != expected {
		fmt.Printf("FAIL: %s -> got %q, want %q\\n", label, actual, expected)
		failed++
		return
	}
	passed++
}

func expectNoPanic(label string, fn func()) {
	defer func() {
		if r := recover(); r != nil {
			fmt.Printf("FAIL: %s -> panic: %v\\n", label, r)
			failed++
		}
	}()
	fn()
	passed++
}

func main() {
${checks.map((c) => `\t${c}`).join("\n")}
	fmt.Printf("SUMMARY:%d:%d\\n", passed, failed)
	if failed > 0 {
		os.Exit(1)
	}
}
`;

  fs.writeFileSync(entriesTestPath, goCode);
  try {
    const out = runGoFile(entriesTestPath);
    for (const line of out.split(/\r?\n/)) {
      const m = line.match(/^SUMMARY:(\d+):(\d+)$/);
      if (m) {
        passed += Number(m[1]);
        failed += Number(m[2]);
      } else if (line.trim()) {
        console.log(line);
      }
    }
  } catch (e: any) {
    const out = (e.stdout?.toString() || "") + "\n" + (e.stderr?.toString() || e.message);
    console.log(out.trim());
    const m = out.match(/SUMMARY:(\d+):(\d+)/);
    if (m) {
      passed += Number(m[1]);
      failed += Number(m[2]);
    } else {
      failed += checks.length;
    }
  }

  // 2. Compile & run each Go recipe and verify exact stdout matches recipe.output
  for (const recipe of goRecipes) {
    const recipePath = path.join(tempDir, `recipe_${recipe.id.replace(/[^a-zA-Z0-9_]/g, "_")}.go`);
    fs.writeFileSync(recipePath, recipe.code);
    try {
      const actual = runGoFile(recipePath).replace(/\r\n/g, "\n").trim();
      const expected = recipe.output.replace(/\r\n/g, "\n").trim();
      if (actual === expected) {
        passed++;
      } else {
        console.log(
          `FAIL: recipe "${recipe.id}" -> got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)}`,
        );
        failed++;
      }
    } catch (e: any) {
      console.log(`FAIL: recipe "${recipe.id}" -> ${e.stderr?.toString() || e.message}`);
      failed++;
    }
  }

  report("Go", passed, failed);
  if (failed > 0) process.exit(1);
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
