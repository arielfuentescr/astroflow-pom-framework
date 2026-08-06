# AstroFlow – Playwright + TypeScript POM Framework

end-to-end flow on https://astroflow.wingflows.com/


## Setup

```bash
npm install
npx playwright install --with-deps
```

## Run

```bash
npm test                 # headless, all browsers
npm run test:headed      # see the browser
npm run test:ui          # Playwright UI mode (great for debugging locators)
npm run test:debug       # step through with the inspector
npm run report           # open the last HTML report
```