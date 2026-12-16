export type CurrencyCode = 'USD' | 'PHP';

export const PHP_PER_USD = 64;
export const TOTAL_SLIDES = 11;

export interface PricingTier {
  id: 'freemium' | 'starter' | 'pro' | 'enterprise';
  name: string;
  usdAnnual: number;
  plusSuffix?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  { id: 'freemium', name: 'Freemium Pilot', usdAnnual: 0 },
  { id: 'starter', name: 'Starter Campus', usdAnnual: 4800 },
  { id: 'pro', name: 'Campus Pro', usdAnnual: 10000 },
  { id: 'enterprise', name: 'Enterprise', usdAnnual: 18000, plusSuffix: true },
];

export interface FinancialYear {
  year: number;
  label: string;
  revenuePhpM: number;
  expensesPhpM: number;
  schools: number;
  isInflection?: boolean;
}

export const FINANCIAL_YEARS: FinancialYear[] = [
  { year: 1, label: 'Year 1', revenuePhpM: 2.5, expensesPhpM: 3.2, schools: 6 },
  { year: 2, label: 'Year 2', revenuePhpM: 10.0, expensesPhpM: 4.8, schools: 20, isInflection: true },
  { year: 3, label: 'Year 3', revenuePhpM: 20.0, expensesPhpM: 6.5, schools: 33 },
];

export interface Point2D {
  x: number;
  y: number;
}

export type HotspotId = 'replica' | 'quests' | 'chat' | 'multiplayer';

export const HOTSPOT_COORDS: Record<HotspotId, Point2D> = {
  replica: { x: 185, y: 128 },
  quests: { x: 465, y: 128 },
  chat: { x: 185, y: 272 },
  multiplayer: { x: 465, y: 272 },
};

export const QUAD_HUB: Point2D = { x: 325, y: 200 };

export function clampSlideIndex(index: number, total: number = TOTAL_SLIDES): number {
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(total - 1, Math.trunc(index)));
}

export function formatSlideCounter(index: number, total: number = TOTAL_SLIDES): string {
  const safe = clampSlideIndex(index, total) + 1;
  return `${String(safe).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}

export function formatTierPrice(tier: PricingTier, currency: CurrencyCode): string {
  if (tier.usdAnnual === 0) {
    return currency === 'USD' ? '$0' : '₱0';
  }
  const suffix = tier.plusSuffix ? '+/yr' : '/yr';
  if (currency === 'USD') {
    return `$${tier.usdAnnual.toLocaleString('en-US')}${suffix}`;
  }
  const php = tier.usdAnnual * PHP_PER_USD;
  if (php >= 1_000_000) {
    const millions = Math.round((php / 1_000_000) * 100) / 100;
    return `₱${millions.toFixed(2)}M${suffix}`;
  }
  const thousands = Math.round(php / 1000);
  return `₱${thousands}K${suffix}`;
}

export function calculateNetProfit(year: FinancialYear): number {
  return Math.round((year.revenuePhpM - year.expensesPhpM) * 10) / 10;
}

export function calculateMarketSizing() {
  const tamUsdBillions = 182.5;
  const samSchools = 2500;
  const targetAcvUsd = 10000;
  const samUsd = samSchools * targetAcvUsd;
  const somShare = 0.01;
  const somSchools = Math.round(samSchools * somShare);
  const somUsd = somSchools * targetAcvUsd;
  return {
    tamUsdBillions,
    samSchools,
    targetAcvUsd,
    samUsd,
    somSchools,
    somUsd,
    somPhp: somUsd * PHP_PER_USD,
  };
}

export function computeCampusPath(from: Point2D, targetId: HotspotId): Point2D[] {
  const dest = HOTSPOT_COORDS[targetId];
  if (Math.hypot(from.x - dest.x, from.y - dest.y) < 2) {
    return [dest];
  }
  const waypoints: Point2D[] = [];
  if (Math.abs(from.x - dest.x) < 4 || Math.abs(from.y - dest.y) < 4) {
    waypoints.push(dest);
  } else {
    waypoints.push({ x: from.x, y: QUAD_HUB.y });
    waypoints.push({ x: dest.x, y: QUAD_HUB.y });
    waypoints.push(dest);
  }
  return waypoints;
}

export type TransitionMode = 'morph' | 'wipe' | 'parallax' | 'shutter' | 'portal';

export const TRANSITION_MODES: TransitionMode[] = ['morph', 'wipe', 'parallax', 'shutter', 'portal'];

export function cycleTransitionMode(current: TransitionMode): TransitionMode {
  const idx = TRANSITION_MODES.indexOf(current);
  return TRANSITION_MODES[(idx + 1) % TRANSITION_MODES.length];
}

export interface Rect2D {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface FlipDelta {
  dx: number;
  dy: number;
  sx: number;
  sy: number;
}

export function computeFlipTransform(from: Rect2D, to: Rect2D): FlipDelta {
  const safeW = to.width > 0 ? to.width : 1;
  const safeH = to.height > 0 ? to.height : 1;
  return {
    dx: Math.round((from.left - to.left) * 100) / 100,
    dy: Math.round((from.top - to.top) * 100) / 100,
    sx: Math.round((from.width / safeW) * 1000) / 1000,
    sy: Math.round((from.height / safeH) * 1000) / 1000,
  };
}

export function decodeTextAtProgress(target: string, progress: number): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+';
  const lockedCount = Math.floor(target.length * clamped);
  let out = '';
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    if (ch === ' ' || i < lockedCount) {
      out += ch;
    } else {
      const idx = (i * 7 + Math.floor(clamped * 31)) % glyphs.length;
      out += glyphs[idx];
    }
  }
  return out;
}

export function formatManuscriptCue(tag: string, body: string): { label: string; text: string } {
  return {
    label: tag.trim().toUpperCase(),
    text: body.trim(),
  };
}


