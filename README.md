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

## Files

- `index.html` - app shell and forms
- `styles.css` - responsive layout and visual design
- `app.js` - event data, calendar rendering, filters, and local storage

## Data Notes

Macro and Fed dates should be verified against official sources before trading. Earnings dates are intentionally marked as estimates/TBA until confirmed by each company's investor-relations page.
