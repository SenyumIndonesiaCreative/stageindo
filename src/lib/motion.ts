export const isCalm = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = (value: number, low: number, high: number): number => Math.max(low, Math.min(high, value));
export const mod = (value: number, count: number): number => ((value % count) + count) % count;
