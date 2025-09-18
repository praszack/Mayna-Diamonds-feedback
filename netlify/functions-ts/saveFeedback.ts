import { Handler } from '@netlify/functions';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

// Helper function to validate environment variables
function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

// Initialize authentication with Google Sheets
const setupAuth = () => {
  const privateKey = getEnvVar('GOOGLE_PRIVATE_KEY').replace(/\\n/g, '\n');
  const clientEmail = getEnvVar('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  
  return new JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
};

let SPREADSHEET_ID: string;

export const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
      headers: { 'Content-Type': 'application/json' },
    };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    const auth = setupAuth();
    SPREADSHEET_ID = getEnvVar('GOOGLE_SHEET_ID');
    const doc = new GoogleSpreadsheet(SPREADSHEET_ID, auth);

    await doc.loadInfo(); // loads document properties and worksheets
    const sheet = doc.sheetsByIndex[0]; // or use doc.sheetsById[id] or doc.sheetsByTitle[title]

    // Define headers in the order you want them in the sheet
    const headers = [
      'Submission Date', 'Rating', 'Made Purchase', 'Stood Out', 
      'Jewels Considered', 'Name', 'Phone'
    ];

    // Ensure header row exists
    const currentHeaders = sheet.headerValues || [];
    if (headers.some(header => !currentHeaders.includes(header))) {
        await sheet.setHeaderRow(headers);
    }
    
    // Append the new row with data mapped to headers
    await sheet.addRow({
      'Submission Date': data.feedbackDate ? new Date(data.feedbackDate).toISOString() : new Date().toISOString(),
      'Rating': data.rating,
      'Made Purchase': data.purchase,
      'Stood Out': data.reason?.join(', ') || '',
      'Jewels Considered': data.jewelTypes?.join(', ') || '',
      'Name': data.name,
      'Phone': data.phone,
    });

    return {
      statusCode: 201,
      body: JSON.stringify({ message: 'Feedback saved successfully.' }),
      headers: { 'Content-Type': 'application/json' },
    };
  } catch (error) {
    console.error('Error saving to Google Sheets:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal Server Error', details: errorMessage }),
      headers: { 'Content-Type': 'application/json' },
    };
  }
};