import { VITE_GOOGLE_SHEETS_API_KEY, VITE_SPREADSHEET_ID, VITE_RANGE } from '$env/static/private';

export async function GET() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${VITE_SPREADSHEET_ID}/values/${VITE_RANGE}?key=${VITE_GOOGLE_SHEETS_API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.error('Error fetching data from Google Sheets:', response.statusText);
      return {
        status: response.status,
        body: { error: response.statusText }
      };
    }

    const data = await response.json();
    return {
      body: data
    };
  } catch (error) {
    console.error('Network or other error:', error);
    return {
      status: 500,
      body: { error: 'Internal Server Error' }
    };
  }
}
