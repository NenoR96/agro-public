import Link from 'next/link';
export default function NotFound() {
  return <section className="section container"><span className="eyebrow">404 · AGROSYM</span><h1>Page not found / Stranica nije pronađena</h1><p><Link className="button" href="/en">English homepage</Link> <Link className="button" href="/sr-Latn">Početna stranica</Link></p></section>;
}
