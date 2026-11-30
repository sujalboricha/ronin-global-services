# Google Sheets form setup

The quote form (`/quote`) sends each submission to a small Google Apps Script
that adds a row to a Google Sheet. It is free and owned by the company's Google
account. No server is needed.

## 1. Create the Sheet
1. In the company's Google account, create a new Google Sheet, e.g. "Website enquiries".
2. In row 1, add these headers (exact names, in this order):
   `Timestamp | Name | Email | Phone | Company | Service | Message`

## 2. Add the script
1. In the Sheet: **Extensions → Apps Script**.
2. Replace the contents with:

```js
function doPost(e) {
  var p = e.parameter || {};

  // Ignore bot submissions (honeypot field filled)
  if (p.website) {
    return ContentService.createTextOutput("ok");
  }

  // Basic server-side check
  if (!p.name || !p.email || !p.service || !p.message) {
    return ContentService.createTextOutput("invalid");
  }

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  sheet.appendRow([
    new Date(),
    p.name,
    p.email,
    p.phone || "",
    p.company || "",
    p.service,
    p.message
  ]);

  return ContentService.createTextOutput("ok");
}
```

## 3. Deploy
1. **Deploy → New deployment → type: Web app**.
2. Execute as: **Me**. Who has access: **Anyone**.
3. Authorise when asked, then copy the **Web app URL**.
4. Paste it into `formEndpoint` in `src/data/site.ts`.
5. Rebuild and redeploy the website.

## 4. Test
Submit the form on the live site and check that a new row appears in the Sheet.
If you change the script later, use **Deploy → Manage deployments → Edit → New version**
(the URL stays the same).

## Notes
- The browser cannot read the script's reply, so the site shows success when the
  request is sent. Always test after setup.
- Optional: in the Sheet use **Tools → Notification rules** to get an email for every new row.
- The form collects personal data (name, email, phone). Decide with the company
  whether a privacy notice is needed before launch.
