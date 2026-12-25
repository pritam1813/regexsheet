import type { RegexCategory } from "./regex";

export const rustRegexCategories: RegexCategory[] = [
  {
    id: "regex-methods",
    title: "Compile, search and replace",
    entries: [
      {
        syntax: "Regex::new(pattern)",
        description: "Compile once and reuse the Regex. Return the error with ? when the pattern comes from a user.",
        example: 'Regex::new(r"[0-9]+").is_ok() → true',
      },
      {
        syntax: "re.is_match(text)",
        description: "Check for a match anywhere. Use \\A and \\z to require the whole input, even in multiline mode.",
        example: 'Regex::new(r"\\A[a-z]+\\z")?.is_match("tea2") → false',
      },
      {
        syntax: "re.find(text)",
        description: "Get the first match or None. The range uses UTF-8 byte offsets, so the é takes two bytes.",
        example: 'Regex::new(r"cat")?.find("é cat").map(|m| m.range()) → Some(3..6)',
      },
      {
        syntax: "re.find_iter(text)",
        description: "Visit non-overlapping matches from left to right. Use as_str() to borrow the matched text.",
        example: 'Regex::new(r"\\d+")?.find_iter("a2 b15").count() → 2',
      },
      {
        syntax: "re.captures(text)",
        description: "Read the first match by group. Group 0 holds the entire match. Use get(1) for an optional first group.",
        example: 'Regex::new(r"id=(\\d+)")?.captures("id=42").map(|c| c[1].to_owned()) → Some("42")',
      },
      {
        syntax: "re.captures_iter(text)",
        description: "Read every match with its groups. Prefer find_iter when you only need the full matches.",
        example: 'Regex::new(r"(\\w+)=(\\d+)")?.captures_iter("x=1 y=2").count() → 2',
      },
      {
        syntax: "re.replace(text, repl)",
        description: "Replace the first match. The result can borrow the original string if nothing changes.",
        example: 'Regex::new(r"cat")?.replace("cat cat", "fox") → "fox cat"',
      },
      {
        syntax: "re.replace_all(text, repl)",
        description: "Replace every non-overlapping match. Use $1 for group one and $$ for a literal dollar sign.",
        example: 'Regex::new(r"(\\d+)")?.replace_all("a2 b5", "[$1]") → "a[2] b[5]"',
      },
    ],
  },
  {
    id: "rust-syntax",
    title: "Raw strings, groups and flags",
    entries: [
      {
        syntax: 'r"..."',
        description: "Raw string literals pass backslashes through to the regex parser. A regular Rust string needs an extra backslash.",
        example: 'r"\\d+" == "\\\\d+" → true',
      },
      {
        syntax: 'r#"..."#',
        description: "Use matching hash marks around a raw string to include double quotes in the pattern.",
        example: 'Regex::new(r#""[^"]+""#)?.is_match(r#"say "hi""#) → true',
      },
      {
        syntax: "(?P<key>...)",
        description: "Name a capture and read it with name(). In replacement text, use ${key} to separate the name from adjacent letters.",
        example: 'Regex::new(r"(?P<key>\\w+)")?.replace("red", "${key}der") → "redder"',
      },
      {
        syntax: "(?i)",
        description: "Ignore case. Wrap a subpattern in (?i:...) to limit the flag to that group.",
        example: 'Regex::new(r"(?i:rust)-A")?.is_match("Rust-A") → true',
      },
      {
        syntax: "(?m)",
        description: "Let ^ and $ match line boundaries within the input.",
        example: 'Regex::new(r"(?m)^ok$")?.is_match("wait\\nok") → true',
      },
      {
        syntax: "(?s)",
        description: "Allow a dot to match a newline as well as other characters.",
        example: 'Regex::new(r"(?s)a.b")?.is_match("a\\nb") → true',
      },
      {
        syntax: "(?x)",
        description: "Ignore pattern whitespace and allow # comments. Use \\x20 for a literal space in this mode.",
        example: 'Regex::new(r"(?x) a \\x20 b")?.is_match("a b") → true',
      },
      {
        syntax: "Lookaround and backreferences",
        description: "The regex crate rejects lookaround and pattern backreferences. Compare captures in Rust. For a fixed pattern, a single search is linear in input length.",
        example: 'Regex::new(r"(ab)\\1").is_err() → true',
      },
    ],
  },
];

// The site's interactive tester uses JavaScript, which has different syntax.
for (const category of rustRegexCategories) {
  for (const entry of category.entries) entry.tryPattern = null;
}

export const rustRecipes = [
  {
    id: "read-settings",
    title: "Read settings by name",
    description: "Iterate over key-value pairs and borrow both captures from each match.",
    output: "width = 320\nheight = 200",
    code: String.raw`use regex::Regex;

fn main() -> Result<(), regex::Error> {
    let re = Regex::new(r"(?P<key>\w+)=(?P<value>\d+)")?;
    for caps in re.captures_iter("width=320 height=200") {
        println!("{} = {}", &caps["key"], &caps["value"]);
    }
    Ok(())
}`,
  },
  {
    id: "reuse-pattern",
    title: "Reuse a fixed pattern with LazyLock",
    description: "Rust 1.80 or newer initializes this static on first use and shares it across calls.",
    output: "true\nfalse",
    code: String.raw`use regex::Regex;
use std::sync::LazyLock;

static TAG: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r"\A[A-Z]{2}-[0-9]+\z").expect("valid tag pattern")
});

fn main() {
    for tag in ["AB-42", "AB-x"] {
        println!("{}", TAG.is_match(tag));
    }
}`,
  },
  {
    id: "first-number",
    title: "Initialize a local static with OnceLock",
    description: "On Rust 1.70 or newer, get_or_init can keep compilation inside the helper that uses the regex.",
    output: "42\n7",
    code: String.raw`use regex::Regex;
use std::sync::OnceLock;

fn first_number(text: &str) -> Option<&str> {
    static DIGITS: OnceLock<Regex> = OnceLock::new();
    let re = DIGITS.get_or_init(|| {
        Regex::new(r"[0-9]+").expect("valid digits pattern")
    });
    re.find(text).map(|m| m.as_str())
}

fn main() {
    for text in ["id=42", "7 items"] {
        println!("{}", first_number(text).unwrap_or("none"));
    }
}`,
  },
];
