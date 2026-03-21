// Google Apps Script - Deploy as Web App to receive form submissions
// Copy this entire code and paste into Google Apps Script editor

// Configuration
const SHEET_ID = '1yERwgKc5kfRQrjdey3YVj_tEARSgOIbIaMFSNJWCTSs'; // Get from URL: https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit
const SHEET_NAME = 'Responses'; // Name of the sheet tab
const EMAIL_RECIPIENT = 'naijeria@mamatech.co.ke'; // Where to send notifications

// Open spreadsheet
const ss = SpreadsheetApp.openById(SHEET_ID);
const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

/**
 * Handle POST requests from the form
 */
function doPost(e) {
  try {
    // Handle case where e is undefined
    if (!e) {
      throw new Error('No event object received');
    }
    
    let data;
    
    // Handle JSON body (standard POST with JSON)
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch {
        data = e.parameter;
      }
    } 
    // Handle URL parameters (from no-cors or GET-style POST)
    else if (e.parameter && Object.keys(e.parameter).length > 0) {
      data = e.parameter;
    } 
    else {
      throw new Error('No data received');
    }

    // Prepare row data
    const row = [
      data.timestamp || new Date().toLocaleString(),
      data.name || '',
      data.email || '',
      data.company || '',
      data.traction || '',
      data.challenge || '',
      data.timeline || 'Not specified',
      data.budget || 'Not specified',
      data.source || 'Unknown'
    ];

    // Initialize sheet with headers if empty
    if (sheet.getLastRow() === 0) {
      const headers = ['Timestamp', 'Name', 'Email', 'Company', 'Traction', 'Challenge', 'Timeline', 'Budget', 'Source'];
      sheet.appendRow(headers);
      
      // Format headers
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground('#690937');
      headerRange.setFontColor('white');
      headerRange.setFontWeight('bold');
    }

    // Add data to sheet
    sheet.appendRow(row);

    // Auto-resize columns
    sheet.autoResizeColumns(1, 9);

    // Send email notification
    sendEmailNotification(data);

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ success: true, message: 'Data received' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('Error: ' + error);
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Send email notification when new submission received
 */
function sendEmailNotification(data) {
  const subject = `New Sprint Request: ${data.company}`;
  
  const htmlBody = `
    <h2 style="color: #690937; margin-bottom: 20px;">New Product Traction Sprint Request</h2>
    
    <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif;">
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b; width: 120px;">Name:</td>
        <td style="padding: 12px 0; color: #475569;">${data.name}</td>
      </tr>
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b;">Email:</td>
        <td style="padding: 12px 0; color: #475569;">
          <a href="mailto:${data.email}" style="color: #690937; text-decoration: none;">${data.email}</a>
        </td>
      </tr>
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b;">Company:</td>
        <td style="padding: 12px 0; color: #475569;">${data.company}</td>
      </tr>
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b;">Traction:</td>
        <td style="padding: 12px 0; color: #475569;">${data.traction}</td>
      </tr>
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b; vertical-align: top;">What's Stuck:</td>
        <td style="padding: 12px 0; color: #475569; white-space: pre-wrap;">${escapeHtml(data.challenge)}</td>
      </tr>
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b;">Timeline:</td>
        <td style="padding: 12px 0; color: #475569;">${data.timeline || 'Not specified'}</td>
      </tr>
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b;">Budget:</td>
        <td style="padding: 12px 0; color: #475569;">${data.budget || 'Not specified'}</td>
      </tr>
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b;">Found via:</td>
        <td style="padding: 12px 0; color: #690937; font-weight: bold;">${data.source || 'Unknown'}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; font-weight: bold; color: #1e293b;">Submitted:</td>
        <td style="padding: 12px 0; color: #475569;">${data.timestamp}</td>
      </tr>
    </table>

    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
    
    <p style="font-size: 12px; color: #64748b;">
      Submitted: ${data.timestamp}
    </p>
  `;

  try {
    GmailApp.sendEmail(
      EMAIL_RECIPIENT,
      subject,
      `New submission from ${data.name} (${data.email})`,
      {
        htmlBody: htmlBody,
        replyTo: data.email
      }
    );
  } catch (e) {
    Logger.log('Email sending failed: ' + e);
  }
}

/**
 * Escape HTML special characters to prevent injection
 */
function escapeHtml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Test email sending (run this to verify GmailApp works)
 */
function testEmail() {
  GmailApp.sendEmail(
    'info@mamatech.co.ke',
    'Test Email from Apps Script',
    'This is a test to verify email sending works.',
    { htmlBody: '<h1>Test Successful!</h1><p>If you see this, GmailApp is working.</p>' }
  );
  Logger.log('Email sent');
}

/**
 * Test the deployment (run this first)
 */
function testDeployment() {
  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    company: 'Test Company',
    traction: '100 users',
    challenge: 'Testing the form',
    timeline: 'This week',
    budget: '$3k-5k',
    source: 'LinkedIn post',
    timestamp: new Date().toLocaleString()
  };

  // Simulate POST request
  const e = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };

  const result = doPost(e);
  Logger.log(result.getContent());
  Logger.log('Test complete. Check your email and sheet.');
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Form endpoint is active' }))
    .setMimeType(ContentService.MimeType.JSON);
}
