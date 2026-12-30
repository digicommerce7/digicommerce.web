# QA report: client revision
Chromium emulation, local server. Online project photos were replaced by stand-ins.
- 17 pages and 404 at 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920px (reduced motion): no overflow, console errors, broken internal links or images.
- Seven testimonials present with exact text. Form validation, WhatsApp and email handoff, sticky header and WebGL-off fallback passed.

| Lighthouse 12.8.2, no GPU | Perf | A11y | Best | SEO |
|---|---|---|---|---|
| Mobile, preview build (3 runs) | 89, 99, 100 | 100 | 100 | 66 |
| Desktop, preview build | 100 | 100 | 100 | 66 |
| Mobile, with a test domain | 99 | 100 | 100 | 100 |
| Mobile, software-drawn animations | 69 | 100 | 100 | 66 |

SEO is 66 on the preview because indexing is blocked on purpose. Not tested on physical devices or Safari.
