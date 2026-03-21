# Product Traction Sprint Landing Page — Setup Guide

## Quick Start

### 1. Create Your Google Form

Go to [Google Forms](https://forms.google.com) and create a form with these fields:
- Name
- Email
- Company/Product Name
- Current Traction
- What's Stuck
- Timeline/Budget

**Get the Form ID & Field IDs:**
1. In Form settings, click "Get pre-filled link"
2. Fill out the form with dummy data
3. Copy the URL that appears
4. Extract:
   - **Form ID**: `https://docs.google.com/forms/d/e/[FORM_ID]/formResponse`
   - **Field IDs**: Each field has an `entry.XXXXXXXXX` ID in the prefilled URL

Replace these in `app.tsx`:
```javascript
const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';

const FIELD_IDS = {
  name: 'entry.123456789',
  email: 'entry.987654321',
  company: 'entry.456789123',
  traction: 'entry.789123456',
  challenge: 'entry.321654987',
  timeline: 'entry.654321789',
};
```

### 2. Setup Email Notifications (Pick One)

#### Option A: SendGrid (Recommended)
1. Sign up at [SendGrid](https://sendgrid.com) (free tier: 100 emails/day)
2. Create API key and verify sender email
3. Add to `.env.local`:
```
SENDGRID_API_KEY=your_api_key_here
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
OWNER_EMAIL=your_email@example.com
```
4. Install: `npm install @sendgrid/mail`

#### Option B: Resend (Alternative)
1. Sign up at [Resend](https://resend.com)
2. Create API key
3. Add to `.env.local`:
```
RESEND_API_KEY=your_api_key_here
OWNER_EMAIL=your_email@example.com
```
4. Install: `npm install resend`

**Uncomment the relevant option in `route.ts`**

### 3. Project Setup

```bash
# Clone or create your repo
git clone <your-repo-url>
cd product-traction-sprint

# Install dependencies
npm install

# Create environment variables
echo "SENDGRID_API_KEY=your_key_here" > .env.local
echo "OWNER_EMAIL=your_email@example.com" >> .env.local

# Test locally
npm run dev
# Visit http://localhost:3000
```

### 4. Project Structure

```
project-root/
├── app/
│   ├── page.tsx           # Main landing page (use app.tsx content)
│   ├── api/
│   │   └── submit/
│   │       └── route.ts   # Email notification handler
│   ├── globals.css        # Tailwind imports
│   └── layout.tsx         # Root layout
├── public/                # Static files
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── .env.local             # Environment variables (DON'T COMMIT)
```

Create `app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Create `app/layout.tsx`:
```typescript
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Product Traction Sprint',
  description: 'Get your product unstuck in 3–5 days',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### 5. Deploy to GitHub Pages

#### Option A: Using GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm install

      - name: Build
        run: npm run build
        env:
          NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v2
        with:
          path: ./out

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v2
```

#### Option B: Manual Deployment

```bash
# Build for export
npm run build

# This creates /out folder with static files
# Push to your gh-pages branch:
git add out/
git commit -m "Deploy landing page"
git subtree push --prefix out origin gh-pages
```

### 6. GitHub Pages Configuration

1. Go to repo **Settings → Pages**
2. Set **Source** to "Deploy from a branch"
3. Set **Branch** to `gh-pages` (or `main` if using root)
4. Your site will be live at: `https://yourusername.github.io/repo-name`

### 7. Custom Domain (Optional)

1. In **Settings → Pages**, add your custom domain
2. Update DNS records (A, AAAA, or CNAME)
3. Enable "Enforce HTTPS"

### 8. Environment Variables for Production

⚠️ **Important**: API keys in `.env.local` are build-time only and NOT exposed to browser.

For GitHub Actions, add secrets:
1. **Settings → Secrets and variables → Actions**
2. Add:
   - `SENDGRID_API_KEY`
   - `OWNER_EMAIL`
3. Update `.github/workflows/deploy.yml`:
```yaml
- name: Build
  run: npm run build
  env:
    NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}
    SENDGRID_API_KEY: ${{ secrets.SENDGRID_API_KEY }}
    OWNER_EMAIL: ${{ secrets.OWNER_EMAIL }}
```

### 9. Test Everything

**Locally:**
```bash
npm run dev
# Fill form at http://localhost:3000
# Check your email inbox
```

**Before pushing to GitHub:**
```bash
npm run build
# Check for errors
npm start
```

---

## Troubleshooting

### Form not submitting
- Check browser console for errors
- Verify Google Form field IDs match your form
- Ensure CORS headers are correct (Google Forms allows this)

### Email not arriving
- Check `.env.local` for typos
- Verify SendGrid API key is correct
- Check spam folder
- Verify sender email is verified in SendGrid

### GitHub Pages showing 404
- Ensure branch is `gh-pages` in Settings → Pages
- Check that `out/` folder contains `index.html`
- Clear browser cache

### Static export issues
- Use `output: 'export'` in `next.config.js`
- Remove any dynamic routes or API routes that won't work static
- Keep `/api` routes for pre-build email handling (they won't work on static hosting)

---

## Alternative: Use Vercel (Easier)

If you want email to work without managing secrets:

```bash
# Deploy with one command
npm install -g vercel
vercel
```

Then add environment variables in Vercel dashboard. This is free and handles everything automatically.

---

## Final Checklist

- [ ] Google Form created with correct field IDs
- [ ] SendGrid account setup with API key
- [ ] `.env.local` created locally
- [ ] Form submission tested locally
- [ ] Email received in inbox
- [ ] GitHub repo created
- [ ] GitHub Actions workflow added
- [ ] GitHub Pages configured
- [ ] Secrets added to GitHub Actions
- [ ] Deploy workflow runs successfully
- [ ] Landing page live and form works
- [ ] LinkedIn post ready to share

---

## Your Landing Page is Ready!

Now execute your outreach plan:
1. Post on LinkedIn
2. Send DMs (use templates from ACTION_BRIEF.md)
3. Form submissions → Emails to your inbox
4. Close deals

Good luck! 🚀
