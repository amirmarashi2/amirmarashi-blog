export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 190));
}

export const SITE = {
  name: 'وبلاگ امیرحسین مرعشی‌زاده',
  shortName: 'amirmarashi',
  description: 'یادداشت‌های شبکه، لینوکس و اتوماسیون — از تجربه‌های واقعی روی شبکه‌های کوچک و متوسط',
  author: 'امیرحسین مرعشی‌زاده',
  mainSite: 'https://amirmarashi.ir',
  github: 'https://github.com/amirmarashi2',
  auditRepo: 'https://github.com/amirmarashi2/network-audit-kit',
};
