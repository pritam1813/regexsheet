import type { RegexCategory } from "./regex";

export const goRegexCategories: RegexCategory[] = [
  {
    id: "regexp-methods",
    title: "Go regexp methods",
    entries: [
      {
        syntax: "regexp.MustCompile(pattern)",
        description: "Compile a known-valid pattern. MustCompile panics on invalid syntax; use regexp.Compile for input that can be invalid.",
        example: 'regexp.MustCompile(`\\d+`)',
        tryPattern: null,
      },
      {
        syntax: "re.MatchString(text)",
        description: "Report whether the text contains a match. Anchor the pattern with ^ and $ to validate the whole input.",
        example: 'regexp.MustCompile(`^[0-9]+$`).MatchString("42") → true',
        tryPattern: null,
      },
      {
        syntax: "re.FindString(text)",
        description: "Return the leftmost match. An empty result can mean no match or a zero-length match; use FindStringIndex to distinguish them.",
        example: 'regexp.MustCompile(`\\d+`).FindString("id=42") → "42"',
        tryPattern: null,
      },
      {
        syntax: "re.FindAllStringSubmatch(text, n)",
        description: "Return up to n non-overlapping matches. Each result starts with the full match, followed by the capture groups. Use -1 for all matches.",
        example: 'regexp.MustCompile(`([a-z]+)=([0-9]+)`).FindAllStringSubmatch("x=12 y=7", -1)',
        tryPattern: null,
      },
      {
        syntax: "re.Split(text, n)",
        description: "Split on matches of the pattern. Use -1 for all fields or a positive n to limit the result to n fields.",
        example: 'regexp.MustCompile(`[,;]`).Split("a,b;c", -1) → [a b c]',
        tryPattern: null,
      },
      {
        syntax: "re.ReplaceAllString(text, replacement)",
        description: "Replace every match. Use ${1} to refer to the first capture group in replacement text.",
        example: 'regexp.MustCompile(`([a-z]+)=([0-9]+)`).ReplaceAllString("x=12 y=7", "${1}=X") → "x=X y=X"',
        tryPattern: null,
      },
    ],
  },
  {
    id: "re2-syntax",
    title: "Raw strings and RE2 limits",
    entries: [
      {
        syntax: '`\\d+` or "\\\\d+"',
        description: "Backtick-delimited raw strings keep backslashes as written. In double-quoted Go strings, escape each backslash before passing the pattern to regexp.",
        example: 'regexp.MustCompile(`\\d+`)',
        tryPattern: null,
      },
      {
        syntax: "(?i)  (?m)  (?s)  (?U)",
        description: "Set inline flags for case-insensitive matching, line anchors, dot matching newlines, or ungreedy quantifiers. Use (?i:...) to scope a flag to one group.",
        example: 'regexp.MustCompile(`(?i)^go$`).MatchString("GO") → true',
        tryPattern: null,
      },
      {
        syntax: "(?P<name>...) / re.SubexpIndex(name)",
        description: "Name a capture and use its index in FindStringSubmatch results. Check for a match and a nonnegative index before reading the captured value.",
        example: 'regexp.MustCompile(`(?P<key>[a-z]+)=`).SubexpIndex("key") → 1',
        tryPattern: null,
      },
      {
        syntax: "(?=...)  (?!...)  (?<=...)  (?<!...)",
        description: "RE2 does not support lookahead or lookbehind. Match the surrounding text and capture the part you need.",
        example: 'regexp.MustCompile(`id=(\\d+)`).FindStringSubmatch("id=42")[1] → "42"',
        tryPattern: null,
      },
      {
        syntax: "(word)\\1",
        description: "RE2 does not support backreferences in patterns. Capture both values separately and compare them in Go. Capture references in replacement strings are supported.",
        tryPattern: null,
      },
    ],
  },
];

export const goRecipes = [
  {
    id: "first-number",
    title: "Find the first number",
    description: "Compile a pattern with a Go raw string and return the first match.",
    output: "42",
    code: `package main

import (
    "fmt"
    "regexp"
)

func main() {
    re := regexp.MustCompile(\`[0-9]+\`)
    fmt.Println(re.FindString("id=42, total=7"))
}`,
  },
  {
    id: "capture-pairs",
    title: "Extract key and value pairs",
    description: "Read each full match and its capture groups with FindAllStringSubmatch.",
    output: "x=12: x -> 12\ny=7: y -> 7",
    code: `package main

import (
    "fmt"
    "regexp"
)

func main() {
    re := regexp.MustCompile(\`([a-z]+)=([0-9]+)\`)
    for _, match := range re.FindAllStringSubmatch("x=12 y=7", -1) {
        fmt.Println(match[0]+":", match[1], "->", match[2])
    }
}`,
  },
  {
    id: "mask-values",
    title: "Mask values and keep their keys",
    description: "Use a replacement group reference to preserve each captured key.",
    output: "x=X y=X",
    code: `package main

import (
    "fmt"
    "regexp"
)

func main() {
    re := regexp.MustCompile(\`([a-z]+)=([0-9]+)\`)
    fmt.Println(re.ReplaceAllString("x=12 y=7", "\${1}=X"))
}`,
  },
];
