const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', euro: '€', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', copy: '©' };
export function decodeText(value: string): string {
  return value.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, entity: string) => {
    if (!entity.startsWith('#')) return entities[entity] ?? match;
    const number = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1));
    return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : '';
  });
}
// Plain text is always emitted as React text nodes, never inserted as HTML.
export function plainText(value: string) {
  return decodeText(value.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<br\s*\/?\s*>|<\/(?:p|li|div)>/gi, '\n').replace(/<[^>]*>/g, ''));
}
export function safeHref(value: string): string | undefined {
  const decoded = decodeText(value).trim();
  if (/[\u0000-\u001f\u007f\\]/.test(decoded)) return undefined;
  if (/^\/(?!\/|\\)/.test(decoded) && !decoded.includes('\\')) return decoded;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(decoded)) return decoded;
  return undefined;
}
