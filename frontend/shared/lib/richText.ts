export type Segment =
  | { kind: 'text'; text: string }
  | { kind: 'email' }
  | { kind: 'link'; text: string; href: string };

/** Splits a translated paragraph on `{email}` and `[text](url)`. */
export function parseRichText(source: string): Segment[] {
  return source
    .split(/(\{email\}|\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((part): Segment => {
      if (part === '{email}') return { kind: 'email' };
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      return link ? { kind: 'link', text: link[1], href: link[2] } : { kind: 'text', text: part };
    });
}
