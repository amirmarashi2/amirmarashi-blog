import type { CollectionEntry } from 'astro:content';

export type Lang = 'fa' | 'en';

export function formatDate(date: Date, lang: Lang = 'fa'): string {
  return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {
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
  enName: 'Amir Hossein Marashi Zadeh — Blog',
  shortName: 'amirmarashi',
  description: 'یادداشت‌های شبکه، لینوکس و اتوماسیون — از تجربه‌های واقعی روی شبکه‌های کوچک و متوسط',
  enDescription: 'Notes on networking, Linux and automation from real-world small and mid-size networks',
  author: 'امیرحسین مرعشی‌زاده',
  enAuthor: 'Amir Hossein Marashi Zadeh',
  mainSite: 'https://amirmarashi.ir',
  github: 'https://github.com/amirmarashi2',
  auditRepo: 'https://github.com/amirmarashi2/network-audit-kit',
};

/** Post ids look like "slug" (fa) or "en/slug" (en). */
export function baseSlug(id: string): string {
  return id.startsWith('en/') ? id.slice(3) : id;
}

export function postUrl(post: Pick<CollectionEntry<'posts'>, 'id' | 'data'>): string {
  const base = baseSlug(post.id);
  return post.data.lang === 'en' ? `/en/posts/${base}/` : `/posts/${base}/`;
}

export const UI = {
  fa: {
    lang: 'fa' as Lang,
    htmlLang: 'fa',
    dir: 'rtl' as const,
    home: '/',
    otherHome: '/en/',
    navPosts: 'نوشته‌ها',
    navMain: 'سایت اصلی',
    navGithub: 'گیت‌هاب',
    switchLabel: 'EN',
    switchTitle: 'Read in English',
    postsHeading: 'نوشته‌ها',
    postCount: (n: number) => `${n} پست`,
    minRead: (n: number) => `${n} دقیقه مطالعه`,
    backAll: '← بازگشت به همه‌ی نوشته‌ها',
    tagTitle: (t: string) => `نوشته‌های ${t}`,
    tagDesc: (t: string) => `همه‌ی نوشته‌ها با برچسب ${t}`,
    rssLabel: 'RSS',
    heroTitle: 'یادداشت‌های شبکه، لینوکس و اتوماسیون',
    heroText:
      'اینجا چیزهایی را می‌نویسم که در شبکه‌های واقعی یاد گرفته‌ام: بکاپ و audit کانفیگ، اتوماسیون با پایتون و Ansible، میکروتیک و سیسکو، و زیرساخت لینوکسی. کوتاه، کاربردی، بدون شعار.',
    ctaStrong: 'شبکه‌ات را می‌خواهی audit کنی؟',
    ctaText:
      'اسکریپت گزارش‌ساز را روی گیت‌هاب گذاشته‌ام؛ کانفیگ‌ها را می‌خواند و امتیاز می‌دهد. اگر ترجیح می‌دهی کسی برایت اجرا کند، پیام بده.',
    footerRights: '© ۲۰۲۶ امیرحسین مرعشی‌زاده',
    notFoundTitle: 'صفحه پیدا نشد',
    notFoundText: 'این صفحه وجود ندارد یا جابه‌جا شده.',
    notFoundHome: 'بازگشت به صفحه‌ی اصلی',
  },
  en: {
    lang: 'en' as Lang,
    htmlLang: 'en',
    dir: 'ltr' as const,
    home: '/en/',
    otherHome: '/',
    navPosts: 'Posts',
    navMain: 'Main site',
    navGithub: 'GitHub',
    switchLabel: 'فارسی',
    switchTitle: 'خواندن به فارسی',
    postsHeading: 'Posts',
    postCount: (n: number) => `${n} ${n === 1 ? 'post' : 'posts'}`,
    minRead: (n: number) => `${n} min read`,
    backAll: '← Back to all posts',
    tagTitle: (t: string) => `Posts tagged ${t}`,
    tagDesc: (t: string) => `All posts tagged ${t}`,
    rssLabel: 'RSS',
    heroTitle: 'Notes on networking, Linux and automation',
    heroText:
      'Things I have learned on real networks: config backups and audits, automation with Python and Ansible, MikroTik and Cisco, and Linux infrastructure. Short, practical, no fluff.',
    ctaStrong: 'Want your network audited?',
    ctaText:
      'I put the audit script on GitHub; it reads your configs and scores them. If you would rather have someone run it for you, send me a message.',
    footerRights: '© 2026 Amir Hossein Marashi Zadeh',
    notFoundTitle: 'Page not found',
    notFoundText: 'This page does not exist or has moved.',
    notFoundHome: 'Back to home',
  },
};
