# 🚀 Product Traction Sprint Intake API

This repository contains a lightweight Google Apps Script backend to receive form submissions, store them in Google Sheets, and send email notifications for new Product Traction Sprint requests.

---

## 📌 Overview

This script acts as a simple webhook endpoint that:

- Accepts form submissions (JSON or URL-encoded)
- Stores responses in a Google Sheet
- Sends an email notification for each new submission

Designed for fast deployment and minimal setup.

---

## 🧱 Stack

- Google Apps Script
- Google Sheets
- GmailApp / MailApp

---

## ⚙️ Setup

### 1. Create Google Sheet

- Create a new Google Sheet
- Copy the `SHEET_ID` from the URL:

```

[https://docs.google.com/spreadsheets/d/](https://docs.google.com/spreadsheets/d/)<SHEET_ID>/edit

```

- Update in code:

```js
const SHEET_ID = 'YOUR_SHEET_ID';
const SHEET_NAME = 'Responses';
```

---

### 2. Configure Email

Set recipient email:

```js
const EMAIL_RECIPIENT = 'your@email.com';
```

---

### 3. Add Script

* Go to **Extensions → Apps Script**
* Paste the code into the editor
* Save project

---

### 4. Authorize

Run:

```js
testEmail()
```

Grant all required permissions.

---

### 5. Deploy as Web App

* Click **Deploy → Manage Deployments → New Deployment**

* Select **Web App**

* Set:

  * Execute as: `Me`
  * Who has access: `Anyone`

* Deploy and copy the **Web App URL**

---

## 🔌 API Usage

### Endpoint

```
POST / (Web App URL)
```

---

### Supported Payloads

#### JSON

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Startup Inc",
  "traction": "50 users",
  "challenge": "Low retention",
  "timeline": "ASAP",
  "budget": "$300",
  "source": "LinkedIn"
}
```

#### URL Encoded (fallback)

```
name=John&email=john@example.com&company=Startup
```

---

## 🧾 Data Storage

Submissions are stored in Google Sheets with the following columns:

* Timestamp
* Name
* Email
* Company
* Traction
* Challenge
* Timeline
* Budget
* Source

---

## 📧 Email Notifications

Each submission triggers an email with:

* User details
* Product context
* Challenge summary
* Timeline + budget

---

## 🧪 Testing

### Test Email

```js
testEmail()
```

### Test Endpoint

```js
testDeployment()
```

Check:

* Google Sheet updated
* Email received

---

## 🐛 Troubleshooting

### No Email Received

* Ensure script is authorized
* Check spam folder
* Confirm deployment settings:

  * Execute as: **Me**
  * Access: **Anyone**

### Script Not Triggering

* Verify correct Web App URL
* Check request method is POST
* Inspect logs:

  * Apps Script → Executions

---

## 🔒 Notes

* This is a lightweight solution (not production-hardened)
* No authentication implemented
* Suitable for low-volume intake flows

---

## 🚀 Future Improvements

* Add validation layer
* Add spam protection (reCAPTCHA / honeypot)
* Integrate with CRM (Airtable, HubSpot, etc.)
* Add Slack notifications
* Store structured JSON instead of flat rows

---

## 📄 License

MIT
