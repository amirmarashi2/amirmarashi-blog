# وبلاگ amirmarashi.ir

وبلاگ شخصی امیرحسین مرعشی‌زاده — یادداشت‌های شبکه، لینوکس و اتوماسیون.
ساخته‌شده با [Astro](https://astro.build) به‌صورت کاملاً استاتیک، فارسی و راست‌چین، با تم روشن/تیره.

## اجرای محلی

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # خروجی در dist/
npm run preview    # پیش‌نمایش خروجی نهایی
```

## افزودن پست جدید

یک فایل `.md` در `src/content/posts/` بساز. نام فایل همان اسلاگ آدرس می‌شود:

`src/content/posts/my-new-post.md` ← `/posts/my-new-post/`

```markdown
---
title: "عنوان پست"
description: "توضیح یک‌خطی برای گوگل و کارت‌های اشتراک‌گذاری"
pubDate: 2026-12-16
tags: ["اتوماسیون شبکه", "پایتون"]
---

متن پست...
```

- `draft: true` بگذاری، پست در خروجی بیلد نمی‌آید.
- تگ‌ها خودکار به `/tags/<نام تگ>/` تبدیل می‌شوند.
- تاریخ‌ها به شمسی نمایش داده می‌شوند.

## دیپلوی روی Cloudflare Pages

1. در داشبورد Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** و مخزن `amirmarashi-blog` را انتخاب کن.
2. تنظیمات بیلد:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION=22`
3. بعد از اولین دیپلوی، در تب **Custom domains** دامنه‌ی `blog.amirmarashi.ir` را اضافه کن. چون DNS دامنه روی Cloudflare است، رکورد CNAME خودکار ساخته می‌شود.
4. در پایان، در تنظیمات DNS دامنه، رکورد apex (`amirmarashi.ir`) را طوری تنظیم کن که به `www` ریدایرکت شود (یا رکورد A/AAAA درست داشته باشد) تا خطای ۵۰۲ بدون www برطرف شود.

از این به بعد با هر `git push` روی `main`، سایت خودکار بیلد و منتشر می‌شود.

## ساختار پروژه

```
src/
  content.config.ts        تعریف مجموعه‌ی پست‌ها و اسکیمای frontmatter
  content/posts/           پست‌ها (Markdown)
  layouts/Base.astro       قالب اصلی، متا تگ‌ها، تم، هدر و فوتر
  pages/index.astro        صفحه‌ی اصلی (لیست پست‌ها)
  pages/posts/[...slug].astro   صفحه‌ی هر پست
  pages/tags/[tag].astro   صفحه‌ی هر برچسب
  pages/rss.xml.js         فید RSS
  pages/404.astro          صفحه‌ی ۴۰۴
  styles/global.css        استایل‌ها (متغیرهای تم روشن/تیره)
  lib/site.ts              اطلاعات سایت و ابزارهای تاریخ و زمان مطالعه
public/
  favicon.svg
  robots.txt
```

## نکات

- دامنه‌ی اصلی سایت در `astro.config.mjs` (`site`) و `public/robots.txt` تنظیم شده است؛ اگر دامنه عوض شد، این دو جا را به‌روز کن.
- برای تغییر پالت رنگ، متغیرهای `:root` و `[data-theme='dark']` در `src/styles/global.css` را ویرایش کن.

## دیپلوی روی cPanel

خروجی `dist/` استاتیک است و روی هاست cPanel بدون Node اجرا می‌شود.

1. در cPanel یک ساب‌دامین بساز: `blog.amirmarashi.ir` با Document Root برابر `public_html/blog` (یا مسیری که cPanel می‌سازد).
2. `npm run build` (یا از ریشه‌ی `site/`: `python package_for_cpanel.py`).
3. فایل `deploy/amirmarashi-blog.zip` را در File Manager داخل `public_html/blog/` آپلود و Extract کن.
4. `https://blog.amirmarashi.ir` را باز کن؛ نسخه‌ی انگلیسی هم زیر `/en/` است.

`.htaccess` داخل `public/` به `dist/` کپی می‌شود و HTTPS، کش، فشرده‌سازی و صفحه‌ی ۴۰۴ را تنظیم می‌کند.

### دیپلوی خودکار (اختیاری) با GitHub Actions

همان چهار Secret مخزن اصلی (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR`) را این‌جا هم بساز؛ مقدار `FTP_DIR` را `public_html/blog` بگذار.

## دیپلوی روی cPanel

خروجی `dist/` استاتیک است و روی هاست cPanel بدون Node اجرا می‌شود.

1. در cPanel یک ساب‌دامین بساز: `blog.amirmarashi.ir` با Document Root برابر `public_html/blog` (یا مسیری که cPanel می‌سازد).
2. `npm run build` (یا از ریشه‌ی `site/`: `python package_for_cpanel.py`).
3. فایل `deploy/amirmarashi-blog.zip` را در File Manager داخل `public_html/blog/` آپلود و Extract کن.
4. `https://blog.amirmarashi.ir` را باز کن؛ نسخه‌ی انگلیسی هم زیر `/en/` است.

`.htaccess` داخل `public/` به `dist/` کپی می‌شود و HTTPS، کش، فشرده‌سازی و صفحه‌ی ۴۰۴ را تنظیم می‌کند.

### دیپلوی خودکار (اختیاری) با GitHub Actions

همان چهار Secret مخزن اصلی (`FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR`) را این‌جا هم بساز؛ مقدار `FTP_DIR` را `public_html/blog` بگذار.
