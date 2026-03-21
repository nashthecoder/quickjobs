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
    Logger.log('Incoming data: ' + JSON.stringify(data));
    try {
      sendEmailNotification(data);
    } catch (e) {
      Logger.log('sendEmailNotification failed: ' + e.toString());
    }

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
  try {
    const recipient = EMAIL_RECIPIENT;
    const replyToEmail = data.email && data.email.includes('@') 
      ? data.email 
      : recipient;

    const subject = `New Sprint Request: ${data.company || 'Unknown Company'}`;

    const plainText = `
New Product Traction Sprint Request

Name: ${data.name || 'N/A'}
Email: ${data.email || 'N/A'}
Company: ${data.company || 'N/A'}
Traction: ${data.traction || 'N/A'}

Challenge:
${data.challenge || 'N/A'}

Timeline: ${data.timeline || 'Not specified'}
Budget: ${data.budget || 'Not specified'}
Source: ${data.source || 'Unknown'}

Submitted: ${data.timestamp || new Date().toLocaleString()}
    `;

    const htmlBody = `
      <h2>New Product Traction Sprint Request</h2>
      <p><strong>Name:</strong> ${data.name || 'N/A'}</p>
      <p><strong>Email:</strong> ${data.email || 'N/A'}</p>
      <p><strong>Company:</strong> ${data.company || 'N/A'}</p>
      <p><strong>Traction:</strong> ${data.traction || 'N/A'}</p>
      <p><strong>Challenge:</strong><br>${escapeHtml(data.challenge)}</p>
      <p><strong>Timeline:</strong> ${data.timeline || 'Not specified'}</p>
      <p><strong>Budget:</strong> ${data.budget || 'Not specified'}</p>
      <p><strong>Source:</strong> ${data.source || 'Unknown'}</p>
      <p><strong>Submitted:</strong> ${data.timestamp}</p>
    `;

    Logger.log('Attempting to send email...');

    GmailApp.sendEmail(
      recipient,
      subject,
      plainText,
      {
        htmlBody: htmlBody,
        replyTo: replyToEmail
      }
    );

    Logger.log('Email sent successfully');

  } catch (error) {
    Logger.log('EMAIL ERROR: ' + error.toString());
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
