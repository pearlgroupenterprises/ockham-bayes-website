# Ockham Bayes — production website

Standalone, dependency-free static HTML, CSS, JavaScript and local assets, preserving the approved concept.

## Netlify
- Publish directory: repository root (no build command or package install).
- Enable Netlify Forms detection before deploying.
- Form name: `contact`. Field names: `name`, `organization`, `email`, `message`, `bot-field`. Native POST fallback uses `/thank-you`; JavaScript shows an inline result.
- Configure an email submission notification to hello@ockhambayes.com in the Netlify dashboard. If team membership is required, confirm that mailbox is an eligible team member before activating notifications.
- Verify a test submission is captured and the notification is delivered. Do not treat a successful HTTP response alone as proof of delivery.
- Connect the custom domain separately when ready.

## Image and type
Hero photograph: Queensland, Australia / Unsplash. Source: https://unsplash.com/photos/brisbane-skyline-and-river-at-sunset-Y6yDS-LoK6s/ — https://unsplash.com/license. Local WebP resize of the original.
Fonts: local WOFF assets and their license files.
