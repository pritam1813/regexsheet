export interface PdfCheatSheet {
  title: string;
  lang: string;
  slug: string;
  icon: string;
  badge: string;
  description: string;
  highlights: string[];
  pages: string;
  fileSizeEstimate?: string;
  targetPage: string;
}

export const pdfCheatSheets: PdfCheatSheet[] = [
  {
    title: "Universal Regex Cheat Sheet",
    lang: "Universal",
    slug: "universal",
    icon: "📄",
    badge: "All Engines",
    description:
      "Core syntax, character classes, anchors, quantifiers, groups, lookarounds, and flags compatible across major engines.",
    highlights: ["Character Classes", "Anchors", "Quantifiers", "Flags"],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/",
  },
  {
    title: "JavaScript Regex Cheat Sheet",
    lang: "JavaScript",
    slug: "javascript",
    icon: "💛",
    badge: "ECMAScript 2024",
    description:
      "RegExp methods (test, exec), String methods (match, matchAll, replace, replaceAll, split), v flag, and named capture groups.",
    highlights: ["RString Methods", "Flags", "Named Groups"],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/javascript",
  },
  {
    title: "Python Regex Cheat Sheet",
    lang: "Python",
    slug: "python",
    icon: "🐍",
    badge: "Python 3 re",
    description:
      "re module functions (search, match, findall, sub), Match object methods, verbose mode (re.X), and raw string notation.",
    highlights: ["re Module Functions", "Match Object", "re Flags"],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/python",
  },
  {
    title: "Java Regex Cheat Sheet",
    lang: "Java",
    slug: "java",
    icon: "☕",
    badge: "Java 8+",
    description:
      "Pattern and Matcher classes, double escaping (\\\\d), embedded flag expressions, and regex stream operations.",
    highlights: [
      "Matcher",
      "Double Escape Rules",
      "Embedded Flags (?i)",
      "MatchResult & Streams",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/java",
  },
  {
    title: "Go Regex Cheat Sheet",
    lang: "Go",
    slug: "go",
    icon: "🔹",
    badge: "Go regexp / RE2",
    description: "Go regexp matching, capture groups, replacement strings, raw literals, and RE2 limitations.",
    highlights: ["Go regexp methods", "Raw strings", "RE2 limits"],
    pages: "2 Pages",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/go",
  },
  {
    title: "Rust Regex Cheat Sheet",
    lang: "Rust",
    slug: "rust",
    icon: "🦀",
    badge: "Rust regex crate",
    description: "Match UTF-8 text, extract named groups and replace matches with Rust’s regex crate.",
    highlights: ["Regex methods", "Raw strings", "Inline flags"],
    pages: "2 Pages",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/rust",
  },
  {
    title: "R Regex Cheat Sheet",
    lang: "R",
    slug: "r",
    icon: "📊",
    badge: "Base R & stringr",
    description:
      "Base R functions (grep, grepl, regexpr, sub) and Tidyverse stringr functions (str_detect, str_extract, str_replace).",
    highlights: [
      "Base R Functions",
      "stringr",
      "PCRE vs TRE engines",
      "Vectorized Operations",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/r",
  },
  {
    title: "C# Regex Cheat Sheet",
    lang: "C#",
    slug: "csharp",
    icon: "🔷",
    badge: ".NET 7 / 8 / 9",
    description:
      "System.Text.RegularExpressions, [GeneratedRegex] source generators, Match/Group/Capture model, balancing groups, and timeouts.",
    highlights: [
      "Regex Class",
      "[GeneratedRegex]",
      "Flags",
      "Balancing Groups",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/csharp",
  },
  {
    title: "SQL Regex Cheat Sheet",
    lang: "SQL",
    slug: "sql",
    icon: "🗄️",
    badge: "Cross-RDBMS",
    description:
      "PostgreSQL POSIX operators (~, ~*), MySQL REGEXP/RLIKE, Oracle/Snowflake REGEXP_LIKE, and BigQuery functions.",
    highlights: [
      "REGEXP_LIKE / SUBSTR",
      "PostgreSQL ~ & ~*",
      "Cloud DW Functions",
      "Parsing",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/sql",
  },
  {
    title: "Perl Regex Cheat Sheet",
    lang: "Perl",
    slug: "perl",
    icon: "🐪",
    badge: "Perl 5.14+ & PCRE",
    description:
      "Pattern binding (=~, !~), s/// substitutions, special variables ($1, %+, \\K), recursive regex (?R), and modifiers.",
    highlights: [
      "Pattern Binding",
      "Modifiers",
      "Special Vars",
      "Recursive Patterns",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/perl",
  },
  {
    title: "Notepad++ Regex Cheat Sheet",
    lang: "Notepad++",
    slug: "notepad-plus-plus",
    icon: "📝",
    badge: "Find & Replace",
    description:
      "PCRE regex search mode, universal newlines (\\R), case modifications (\\U, \\L, \\u), keep-out (\\K), and batch text recipes.",
    highlights: [
      "Universal Newlines",
      "Case Modifiers",
      "Capture Groups",
      "Find & Replace",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/notepad-plus-plus",
  },
  {
    title: "Vim Regex Cheat Sheet",
    lang: "Vim",
    slug: "vim",
    icon: "🟢",
    badge: "Vim & Neovim",
    description:
      "Very magic mode (\\v), search & replace (:%s), :g and :v global commands, \\zs & \\ze boundaries, and expression replacements.",
    highlights: [
      "Very Magic Mode",
      "Substitute",
      "Match Bounds",
      "Expression Register",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/vim",
  },
  {
    title: "Grep Regex Cheat Sheet",
    lang: "grep",
    slug: "grep",
    icon: "🔍",
    badge: "CLI & POSIX",
    description:
      "Extended regex (-E), PCRE (-P), recursive search, output control (-o, -v, -n), context lines (-C), and POSIX character classes.",
    highlights: [
      "Extended (-E) & PCRE (-P)",
      "Flags",
      "Context Lines",
      "POSIX Classes",
    ],
    pages: "1 Page",
    fileSizeEstimate: "A4 / Letter",
    targetPage: "/grep",
  },
];

/**
 * Returns the public download URL for a given PDF slug
 */
export function pdfPath(slug: string): string {
  return `/pdfs/regex-${slug}.pdf`;
}
