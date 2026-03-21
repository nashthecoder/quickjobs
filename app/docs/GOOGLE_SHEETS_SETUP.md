# Product Traction Sprint — HTML + Google Sheets Setup Guide

## Overview

You'll have:
1. **HTML Landing Page** - Beautiful, responsive form (pure HTML/CSS/JS)
2. **Google Sheets** - Auto-collects form submissions
3. **Email Notifications** - Instant email when someone applies
4. **GitHub Pages** - Free hosting

No forms to create. No complicated integrations. Just one simple flow: Form → Google Sheets → Email

---

## Step 1: Create Google Spreadsheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click "New Spreadsheet" → Name it "Traction Sprint Responses"
3. Rename the default sheet to `Responses` (right-click sheet tab)
4. Leave it empty (the script will add headers)
5. Copy the **Spreadsheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/[THIS_IS_YOUR_ID]/edit
   ```

---

## Step 2: Set Up Google Apps Script

### 2a. Open Script Editor

1. In your Google Sheet, go to **Tools → Script editor**
2. Delete any default code
3. Copy the entire code from `apps-script.gs` and paste it

### 2b. Configure the Script

Replace these three lines at the top:
```javascript
const SHEET_ID = 'YOUR_SPREADSHEET_ID';        // Paste your sheet ID
const SHEET_NAME = 'Responses';                 // Keep as is
const EMAIL_RECIPIENT = 'your-email@example.com'; // Your email
```

### 2c. Test the Script

1. Select the `testDeployment` function from dropdown
2. Click **Run** button
3. Authorize the script when prompted (click through all permissions)
4. Check your email for a test message
5. Verify data appears in the Google Sheet

---

## Step 3: Deploy as Web App

### 3a. Create Deployment

1. In Script Editor, click **"Deploy" → "New Deployment"**
2. Select type: **"Web app"**
3. Configure as:
   - Execute as: **Your email**
   - Who has access: **Anyone**
4. Click **"Deploy"**
5. Copy the **Deployment URL** (looks like: `https://script.google.com/macros/d/[ID]/usercall`)

### 3b. Update HTML Form

In `index.html`, find this line (around line 430):
```javascript
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/d/YOUR_DEPLOYMENT_ID/usercall';
```

Replace `YOUR_DEPLOYMENT_ID` with your actual deployment ID from the URL above.

**Example:**
```javascript
// ❌ Before
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/d/YOUR_DEPLOYMENT_ID/usercall';

// ✅ After
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/d/AKfycbw3X1Q9mJ8vP7-L4K2q8N9R0S1T2U3V4W5X/usercall';
```

---

## Step 4: Deploy to GitHub Pages

### 4a. Create GitHub Repo

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it: `traction-sprint-landing` (or whatever you want)
3. Choose "Public"
4. Clone it locally:
```bash
git clone https://github.com/yourusername/traction-sprint-landing.git
cd traction-sprint-landing
```

### 4b. Add Your Files

Copy your updated `index.html` into the repo root.

Create `.gitignore`:
```
# No special files needed
```

Your folder should look like:
```
traction-sprint-landing/
├── index.html
└── .gitignore
```

### 4c. Push to GitHub

```bash
git add .
git commit -m "Initial landing page"
git push origin main
```

### 4d. Enable GitHub Pages

1. Go to repo **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: **main** | folder: **/ (root)**
4. Click **Save**

Your site will be live at:
```
https://yourusername.github.io/traction-sprint-landing
```

---

## Step 5: Test Everything

### Local Test
1. Open `index.html` in your browser
2. Fill out the form
3. Submit
4. Check your email (within 30 seconds)
5. Verify data in Google Sheet

### Live Test
1. Go to your GitHub Pages URL
2. Fill out the form again
3. Check email and sheet

---

## Step 6: Share & Execute

### LinkedIn Post
```
Over the past few weeks, I've been deep in building and shipping — 
including taking an idea to a working product in 24 hours with Njiapanda.

It reminded me of something I've seen over and over:
Most early-stage products don't fail from lack of effort — they stall 
because it's unclear what to fix next.

So for the next couple of weeks, I'm opening up a few Product Traction 
Sprints (3–5 days).

If you have a product that's built (or close), with users or early traction 
but things feel stuck, I'll help you:
• identify what's not working
• map where users are dropping off
• prioritise what to fix
• implement quick, high-impact improvements

[Link to your site]
```

### DM People
Use the templates from `ACTION_BRIEF.md`

---

## Troubleshooting

### Form not submitting
- Check browser console (F12) for errors
- Verify deployment URL is correct in `index.html`
- Make sure Apps Script is deployed as Web App

### Email not arriving
- Run `testDeployment()` again to verify
- Check spam folder
- Verify email address in `apps-script.gs`
- Check Apps Script logs: **View → Logs**

### Data not appearing in Sheet
- Check sheet name is exactly `Responses`
- Verify Spreadsheet ID is correct
- Run `testDeployment()` to test

### GitHub Pages not loading
- Ensure `index.html` is in root folder
- Wait 2-3 minutes for GitHub to deploy
- Check branch is set to `main` in Settings → Pages
- Try clearing browser cache

---

## What Happens When Someone Submits

1. **Form submitted** on your site
2. **JavaScript** sends data to Google Apps Script
3. **Apps Script** receives data
4. **Data stored** in Google Sheet (auto-formatted with headers)
5. **Email sent** to you with submission details
6. **User sees** success message on form

All automatic. No manual work.

---

## Optional: Custom Domain

To use your own domain instead of github.io:

1. Buy domain (Namecheap, GoDaddy, etc.)
2. In **GitHub Settings → Pages**, add your domain
3. Update DNS records at your domain registrar:
   - Type: **A** records pointing to GitHub IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - Or use **CNAME**: point to `yourusername.github.io`
4. Enable "Enforce HTTPS"

---

## Speed Checklist

- [ ] Google Sheet created
- [ ] Apps Script configured with your sheet ID and email
- [ ] Apps Script tested (test email received)
- [ ] Apps Script deployed as Web App
- [ ] Deployment URL copied into `index.html`
- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled
- [ ] Form tested on live site
- [ ] Email received from live submission
- [ ] LinkedIn post ready
- [ ] DM list prepared

You're ready to execute. 🚀

---

## Quick Reference: Finding Your IDs

**Google Sheet ID:**
```
https://docs.google.com/spreadsheets/d/[THIS_ONE]/edit
```

**Apps Script Deployment ID:**
```
https://script.google.com/macros/d/[THIS_ONE]/usercall
```

**GitHub Pages URL:**
```
https://[YOUR_USERNAME].github.io/[REPO_NAME]
```

---

## Still Stuck?

1. Check the browser console (F12) for JS errors
2. Check Apps Script logs for backend errors
3. Verify all IDs are copied correctly (no extra spaces)
4. Make sure Apps Script is deployed as "Web app"
5. Make sure "Who has access" is set to "Anyone"

All the pieces work independently. Test each:
- [ ] Sheet stores data manually
- [ ] Script runs without errors
- [ ] Deployment URL is accessible
- [ ] Form submits on local HTML
