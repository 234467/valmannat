function ensureHeader(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, 4).setValues([["Invité", "Entrée", "Plat", "Dessert"]]);
  }
}

function readChoices() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  ensureHeader(sheet);
  var rows = sheet.getDataRange().getValues();
  var data = {};
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0]) {
      data[rows[i][0]] = {
        entree: rows[i][1] || null,
        plat: rows[i][2] || null,
        dessert: rows[i][3] || null
      };
    }
  }
  return data;
}

function doGet(e) {
  var json = JSON.stringify(readChoices());
  var cb = e.parameter.callback;
  if (cb) {
    return ContentService.createTextOutput(cb + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var payload = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  ensureHeader(sheet);
  var rows = sheet.getDataRange().getValues();
  var rowIndex = sheet.getLastRow() + 1;
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0] === payload.guest) {
      rowIndex = i + 1;
      break;
    }
  }
  sheet.getRange(rowIndex, 1, 1, 4).setValues([[
    payload.guest,
    payload.choice.entree || "",
    payload.choice.plat || "",
    payload.choice.dessert || ""
  ]]);
  return ContentService.createTextOutput("ok").setMimeType(ContentService.MimeType.TEXT);
}
