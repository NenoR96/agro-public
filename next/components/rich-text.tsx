import { plainText, safeHref } from '@/lib/html';
export function RichText({ html, className = '', preserveStrong = false }: { html: string; className?: string; preserveStrong?: boolean }) {
  const text = (value: string) => preserveStrong
    ? value.split(/(<strong\b[^>]*>[\s\S]*?<\/strong>)/gi).map((part, index) =>
      /^<strong\b/i.test(part) ? <strong key={index}>{plainText(part)}</strong> : <span key={index}>{plainText(part)}</span>)
    : plainText(value);
  // Preserve readable text and safe links; never insert legacy or editor input as raw HTML.
  const parts = html.split(/(<a\b[^>]*>[\s\S]*?<\/a>)/gi);
  return <div className={`rich-text ${className}`}>{parts.map((part, index) => {
    const match = part.match(/^<a\b[^>]*href\s*=\s*(['"])(.*?)\1[^>]*>([\s\S]*?)<\/a>$/i);
    const href = match && safeHref(match[2]);
    return href && match ? <a key={index} href={href}>{text(match[3])}</a> : <span key={index}>{text(part)}</span>;
  })}</div>;
}
