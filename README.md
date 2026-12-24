# Coaching FrontDesk Agent

Qualifies fit, goal and budget, answers programme FAQs, and books confirmed discovery calls that show up.

🚀 **Live Interactive Demo:** [Launch App](https://coachingagent.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

- Proposed repo: `roneemedhi/coachingagent-agent` (not created yet)
- Buyer: High-ticket coaches, consultants and cohort programmes
- Pricing: ₹14,999 / $299 pilot month, then ₹19,999 / $399/mo
- Kill criteria: Kill if 30 coach conversations yield fewer than 2 paid pilots, or qualified-call show rate stays under 50% over 30 calls.
- Status: local simulated demo, enquiry-only, no payments, no live messaging, no hardcoded password. Bookings and enquiries save to browser localStorage only; admin inbox exports JSON and CSV.

## Run locally
`npm run serve` then open http://localhost:8814

## Test
`npm test`

## Publish (only after Ronee approval)
Create public repo `roneemedhi/coachingagent-agent`, push this folder, deploy Cloudflare Workers static assets with the included `wrangler.jsonc` (custom domain `coachingagent.productbyronee.me`, workers_dev true), verify title, footer, demo, booking and `/health.json` in a fresh tab. Note Cloudflare Pages soft project limit, Workers route preferred.

© Ronee Medhi · [productbyronee.me](https://productbyronee.me) · [LinkedIn](https://www.linkedin.com/in/roneemedhi)
