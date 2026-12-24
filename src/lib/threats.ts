/* A tripwire for obvious attack attempts. It is not the defence itself (the site has no database and no
   server-side input): it only recognises what a scanner or a curious visitor typically sends. */

export const THREATS = {
  xss: "Cross-site scripting",
  sqli: "SQL injection",
  nosql: "NoSQL injection",
  traversal: "Path traversal",
  command: "Command injection",
  template: "Template injection",
  ssrf: "Server-side request forgery",
  crlf: "Header injection",
  probe: "Probing for secrets",
  scanner: "Automated scanner",
} as const;

export type Threat = keyof typeof THREATS;

// patterns need attack syntax, not just words: an article called "sql-injection-basics" must stay reachable
const RULES: [Threat, RegExp][] = [
  ["template", /\$\{\s*(jndi|env|lower|upper):|\{\{.*[*+].*\}\}|<%=|#\{.*[*+].*\}/i],
  ["xss", /<\s*\/?\s*(script|iframe|svg|img|object|embed|body|math|marquee)\b|javascript\s*:|data\s*:\s*text\/html|\bon(error|load|click|mouseover|focus)\s*=|document\.(cookie|location)|\balert\s*\(/i],
  ["sqli", /\bunion\b[\s/*+]+(all[\s/*+]+)?select\b|\bselect\b.+\bfrom\b.+|\b(or|and)\b\s+['"]?\d+['"]?\s*=\s*['"]?\d+|'\s*(or|and)\s*'[^']*'\s*=|'\s*(--|#|;)|;\s*(drop|delete|insert|update|truncate|alter)\s+|\b(sleep|benchmark|pg_sleep)\s*\(|waitfor\s+delay|information_schema|xp_cmdshell/i],
  ["nosql", /\$(ne|gt|gte|lt|lte|regex|where|in|nin)\b.{0,3}[\]=:]|\[\$(ne|gt|regex|where)\]/i],
  ["traversal", /\.\.[\/\\]|\/etc\/(passwd|shadow|hosts)|\/proc\/self|c:\\windows|(php|file|zip|expect|phar):\/\//i],
  ["command", /(;|\|\||&&|\|)\s*(cat|ls|id|whoami|uname|wget|curl|nc|bash|sh|powershell|ping)\b|\$\([^)]*\)|`[^`]+`|\/bin\/(ba)?sh/i],
  ["ssrf", /169\.254\.169\.254|metadata\.google\.internal|=\s*(https?|gopher|dict):\/\/(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|\[::1\])/i],
  ["crlf", /[\r\n]\s*(set-cookie|location|content-type)\s*:/i],
  ["probe", /\/(\.env|\.git|\.svn|\.aws|\.ssh|\.htaccess|\.htpasswd|wp-admin|wp-login\.php|wp-content|xmlrpc\.php|phpmyadmin|pma|adminer|cgi-bin|vendor\/phpunit|actuator|server-status)(\/|\.|$|\?)|\.(php|asp|aspx|jsp|cgi)(\?|$)|\.(sql|bak)($|\?)/i],
];

const SCANNERS = /sqlmap|nikto|nmap|masscan|nuclei|acunetix|nessus|dirbuster|gobuster|wpscan|zgrab|havij|w3af/i;

const decode = (value: string) => {
  let out = value;
  // attackers encode twice to slip past a single decoding
  for (let i = 0; i < 3; i++) {
    const next = out.replace(/%([0-9a-f]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
    if (next === out) break;
    out = next;
  }
  return out;
};

export function detect(input: string, userAgent = ""): Threat | null {
  if (SCANNERS.test(userAgent)) return "scanner";
  const text = decode(input.slice(0, 4000)).replace(/\/\*.*?\*\//g, " ");
  // in a query string "+" means a space
  const spaced = text.replace(/\+/g, " ");
  return RULES.find(([, rule]) => rule.test(text) || rule.test(spaced))?.[0] ?? null;
}
