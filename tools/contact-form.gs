/** @OnlyCurrentDoc */
// Khuzama Labs contact form: saves each message in the Messages tab and emails it to us.
const TO = 'info@khuzamalabs.com';

function doPost(e) {
  let ok = false;
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const clean = (v, n) => String(v || '').trim().slice(0, n);
    const name = clean(d.name, 80).replace(/\s+/g, ' ');
    const email = clean(d.email, 120);
    const message = clean(d.message, 3000);
    lock.waitLock(10000);
    const cache = CacheService.getScriptCache();
    const count = Number(cache.get('count')) || 0;
    if (!d.botcheck && name && message && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) && count < 30) {
      cache.put('count', String(count + 1), 600); // stops a flood of spam
      const text = v => /^[=+\-@]/.test(v) ? "'" + v : v; // never run as a formula
      messagesTab().appendRow([new Date(), text(name), text(email), text(message)]);
      ok = true;
      try {
        MailApp.sendEmail({ to: TO, replyTo: email, name: 'khuzamalabs.com',
          subject: 'Website message from ' + name,
          body: message + '\n\n' + name + '\n' + email });
      } catch (err) { console.error(err); } // the message is still in the sheet
    }
  } catch (err) { console.error(err); }
  lock.releaseLock();
  return ContentService.createTextOutput(JSON.stringify({ success: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Makes the Messages tab the first time.
function messagesTab() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let tab = file.getSheetByName('Messages');
  if (!tab) {
    tab = file.insertSheet('Messages', 0);
    tab.appendRow(['Date', 'Name', 'Email', 'Message']);
    tab.getRange('A1:D1').setFontWeight('bold').setBackground('#DBABFF');
    tab.getRange('A:D').setVerticalAlignment('top').setWrap(true);
    tab.getRange('A:A').setNumberFormat('d mmm yyyy, h:mm am/pm');
    tab.setFrozenRows(1);
    [170, 170, 230, 520].forEach((w, i) => tab.setColumnWidth(i + 1, w));
  }
  return tab;
}
