import { current, enabled, opts, now, OCC } from './occ';
import { detect, type Occ, type Window_ } from './seasons';
import { COPY } from './occcopy';
import { bool, isEn } from './salla';

export interface Pick { w: Window_ | null; id: Occ | null; phase: 'soon' | 'on' | 'last'; left: number; at: Date }
/** The occasion to dress the store for: the active one, else the next one on the calendar (never empty). */
export function pick(c: Record<string, unknown>): Pick {
  const cur = current(c);
  if (cur.w) return { w: cur.w, id: cur.w.id, phase: cur.phase, left: cur.left, at: cur.at };
  const at = now(c); const d = detect(at, enabled(c), opts(c)); const w = d.next.find((x) => OCC[x.id].pri >= 5) ?? d.next[0] ?? null;
  return { w, id: w?.id ?? null, phase: 'soon', left: w ? Math.ceil((+w.start - +at) / 864e5) : 0, at };
}
/** Ready copy for the occasion and phase: [title, subtitle], plus the CTA. */
export function copy(p: Pick): { title: string; sub: string; cta: string; name: string; emoji: string } {
  if (!p.id) return { title: '', sub: '', cta: '', name: '', emoji: '✨' };
  const en = isEn(); const cp = COPY[p.id]; const ph = p.phase === 'soon' ? cp.soon : cp.on;
  return { title: ph[en ? 2 : 0], sub: ph[en ? 3 : 1], cta: cp.cta[en ? 1 : 0], name: OCC[p.id][en ? 'en' : 'ar'], emoji: OCC[p.id].emoji };
}
/** Palette: the occasion's own colours unless the merchant set custom ones. */
export function palette(c: Record<string, unknown>, p: Pick): [string, string, string] {
  if (bool(c.custom_palette)) return [String(c.color1 || '#1d1640'), String(c.color2 || '#e7c27a'), String(c.color3 || '#f6efe0')];
  return p.id ? OCC[p.id].pal : ['#1d1640', '#e7c27a', '#f6efe0'];
}
