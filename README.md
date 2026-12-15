# Exercise 9: Browser automation with Playwright

I checked the HTMLCats home, Terms and Privacy pages on desktop, tablet and phone screen sizes. Tyler Pe Benito, 101430261.

- `screenshots/` has 9 full-page screenshots, one folder per device
- `text/` has the text from each page
- `tests/main.spec.ts` is the test script
- `playwright.config.ts` sets the three devices

## What I noticed

The Terms and Privacy pages are very long on a phone (26,132 px and 19,229 px). They were too tall to capture at the iPhone 3x resolution, so I saved screenshots at standard resolution.

## Run it

    npm ci
    npx playwright install --with-deps chromium webkit
    npx playwright test
