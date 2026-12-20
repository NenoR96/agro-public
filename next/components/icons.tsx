import type { SVGProps } from 'react';
type Props = SVGProps<SVGSVGElement> & { size?: number };
const icon = (paths: string[]) => function Icon({size = 20, ...props}: Props) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths.map((d, i) => <path d={d} key={i}/>)}</svg>;
};
export const ArrowRight = icon(['M4 12h16', 'm14 6 6 6-6 6']);
export const ArrowUpRight = icon(['M6 18 18 6', 'M6 6h12v12']);
export const ChevronDown = icon(['m6 9 6 6 6-6']);
export const Check = icon(['m5 12 4 4L19 6']);
export const Mail = icon(['M3 5h18v14H3z', 'm3 5 9 7 9-7']);
export const Phone = icon(['M7 3H3v4c0 7.7 6.3 14 14 14h4v-4l-5-2-2 2a15 15 0 0 1-7-7l2-2-2-5Z']);
export const Menu = icon(['M4 6h16M4 12h16M4 18h16']);
export const CalendarDays = icon(['M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 14h1M15 14h1']);
export const MapPin = icon(['M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z', 'M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0']);
export const FileText = icon(['M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h6']);
