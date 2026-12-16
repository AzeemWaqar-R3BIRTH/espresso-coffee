// Strict editorial copy validator enforcing Zero Hyphen & Zero Dash policy
// and Zero Pricing Upfront guard for Chapters 01 to 07.

const FORBIDDEN_DASH_REGEX = /[-–—]/g;

export interface DashViolation {
  path: string;
  value: string;
  matches: string[];
}

export function findForbiddenDashes(text: string): string[] {
  const matches = text.match(FORBIDDEN_DASH_REGEX);
  return matches ? Array.from(matches) : [];
}

/**
 * Recursively inspects an object of user-facing strings for forbidden dashes (-, –, —).
 * Keys ending with Url, Href, id, email, subdomain, or phoneHref are skipped as technical identifiers.
 */
const IGNORED_KEYS = new Set([
  'id',
  'mapsUrl',
  'websiteUrl',
  'instagramUrl',
  'canonicalUrl',
  'phoneHref',
  'whatsappHref',
  'email',
  'subdomain',
  'connectedTo',
  'category',
  'monthlyPricePkr',
  'totalMonthlyPkr',
  'currency',
]);

export function auditObjectForForbiddenDashes(
  node: unknown,
  currentPath = 'root',
  violations: DashViolation[] = []
): DashViolation[] {
  if (typeof node === 'string') {
    const matches = findForbiddenDashes(node);
    if (matches.length > 0) {
      violations.push({ path: currentPath, value: node, matches });
    }
    return violations;
  }

  if (Array.isArray(node)) {
    node.forEach((item, index) => {
      auditObjectForForbiddenDashes(item, `${currentPath}[${index}]`, violations);
    });
    return violations;
  }

  if (node && typeof node === 'object') {
    for (const [key, value] of Object.entries(node as Record<string, unknown>)) {
      if (IGNORED_KEYS.has(key)) continue;
      auditObjectForForbiddenDashes(value, `${currentPath}.${key}`, violations);
    }
  }

  return violations;
}

const PRICING_PATTERN = /\b(PKR|AED|USD|\$|700,000|145,000|110,000|95,000|85,000|75,000|70,000|65,000|55,000)\b/i;

export function hasPricingTokens(text: string): boolean {
  return PRICING_PATTERN.test(text);
}
