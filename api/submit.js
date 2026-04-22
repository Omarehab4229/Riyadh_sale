const { google } = require('googleapis');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    const body = req.body;

    const q3Final =
      body.q3 === 'أخرى' && body.q3_other
        ? 'أخرى: ' + body.q3_other
        : body.q3 || '';

    await sheets.spreadsheets.values.append({
      spreadsheetId: '1SnUiUO6oD25KYLtABHUG6LPic6ATNy8dwb_Oy-gWyrQ',
      range: 'Sheet1!A:I',
      valueInputOption: 'RAW',
      requestBody: {
        values: [[
          new Date().toISOString(),
          body.customer_name  || '',
          body.customer_phone || '',
          body.q1             || '',
          body.q1_notes       || '',
          body.q2             || '',
          body.q2_notes       || '',
          q3Final,
          body.q4             || '',
        ]],
      },
    });

    return res.status(200).json({ success: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message });
  }
}
