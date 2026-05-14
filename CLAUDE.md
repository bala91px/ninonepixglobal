# CLAUDE.md — NinonepixGlobal Website
**Read this first. Every session.**

---

## What This Is

Production website for **NinonepixGlobal Private Limited** — the parent venture group of 91pixels.

**Live target domain:** TBD (to be wired after domain purchase/transfer)  
**CF Pages staging URL:** TBD (assigned after first deploy)  
**GitHub deploy repo:** TBD  
**GitHub source repo:** TBD

---

## File Structure

```
index.html          — Main single-page site (Hero → Who We Are → Founders → Vertical → Global Reach → Contact → Footer)
privacy.html        — Privacy Policy
terms.html          — Terms of Service
refund.html         — Refund Policy
assets/
  site.css          — All site styles
  colors_and_type.css — Brand design tokens (colors, type scale, spacing)
  icons/            — SVG icons
  logo/             — Brand lockups (SVG)
  media/            — Videos (mp4) and images (jpg)
functions/
  api/
    contact.js      — CF Pages Function: handles contact form POST → Resend → hello@91pixels.com
```

---

## Contact Form

- Endpoint: `POST /api/contact`
- Service: Resend API
- Env var needed: `RESEND_API_KEY` (set in CF Pages dashboard → Settings → Environment Variables)
- Delivers to: `hello@91pixels.com` (update once `hello@ninonepixglobal.com` is live)
- FROM address: `onboarding@resend.dev` (update to `noreply@ninonepixglobal.com` once domain is verified in Resend)

---

## Deployment Architecture

```
Source repo (private) — balaak/ninonepixglobal-web
  └── This full directory (HTML + assets + functions + docs)

Deploy repo (public) — bala91px/ninonepixglobal
  └── Same files (CF Pages reads from here)
  └── CF Pages: auto-deploys on push to main
  └── GitHub Pages: fallback at bala91px.github.io/ninonepixglobal
```

---

## Brand

- **Primary blue:** `#0B3C5D`
- **Secondary blue:** `#1C5D99`
- **Gold accent:** `#CBA96A`
- **Fonts:** Inter (sans) + Lora (serif/editorial)
- **Tone:** Calm. Authoritative. Intelligent.

---

## Boss

Bala Kumaran · hello@91pixels.com · Non-coder. Punchy, no fluff. Blueprint before build.

---

## Next Steps (pending)

- [ ] Add `RESEND_API_KEY` to CF Pages env vars
- [ ] Create GitHub repos and push
- [ ] Connect CF Pages to deploy repo
- [ ] Wire custom domain (TBD)
- [ ] Update FROM address in `functions/api/contact.js` once ninonepixglobal.com verified in Resend
