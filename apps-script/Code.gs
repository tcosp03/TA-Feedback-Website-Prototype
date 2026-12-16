/** Google Apps Script starter for the TA Feedback prototype. */
const SHEET_NAME = 'Responses';
function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  sheet.appendRow([new Date(), body.ta, body.helpfulness, body.gradingTimeline, body.feedbackSpeed, body.feedbackQuality, body.knowledge, body.communication, body.satisfaction, body.loved, body.change]);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
