# Market Catalyst Calendar

A standalone financial events calendar for tracking market-moving dates around a VOO/QQQ/SOXL and tech/semiconductor portfolio.

## What It Tracks

- Inflation and economic data: CPI, PPI, jobs, GDP, PCE
- Federal Reserve meetings and minutes
- Earnings windows for AI, cloud, memory, semiconductor, and networking names
- Technical/mechanics dates: monthly options expiration, triple witching, S&P rebalance windows, Nasdaq-100 annual reconstitution
- Custom companies and events saved in browser storage
- Sentiment and key-takeaway notes for past or custom events

## Run Locally

Open `index.html` directly, or run a local static server from this folder:

```powershell
npx serve .
```

Then open the local URL shown by the server.

## Deploy to Render

Run:

```powershell
powershell -ExecutionPolicy Bypass -File ".\deploy-to-render.ps1"
```

The script pushes the latest code to GitHub, makes the repo public for Render, and opens the Render deploy page. Approve the Blueprint deploy in Render.

After Render reports the site is live, verify it:

```powershell
powershell -ExecutionPolicy Bypass -File ".\verify-site.ps1" -Url "https://market-catalyst-calendar.onrender.com"
```

## Files

- `index.html` - app shell and forms
- `styles.css` - responsive layout and visual design
- `app.js` - event data, calendar rendering, filters, and local storage
- `render.yaml` - Render Static Site blueprint

## Data Notes

Macro and Fed dates should be verified against official sources before trading. Earnings dates are intentionally marked as estimates/TBA until confirmed by each company's investor-relations page.
