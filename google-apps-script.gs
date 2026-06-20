const SHEET_NAME = "Sheet1";

const HEADERS = [
  "Thời gian",
  "Tên đại lý / Pháp nhân",
  "Tên viết tắt",
  "Người quyết định / Người được ủy quyền",
  "Số điện thoại",
  "Số lượng NVKD",
  "URL nguồn",
  "Referrer",
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Content",
  "UTM Term",
  "FBCLID",
];

function doGet() {
  return jsonResponse({
    result: "success",
    message: "La Perle F1 form endpoint is ready",
    sheet: SHEET_NAME,
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    if (!e || !e.parameter) {
      throw new Error("Không nhận được dữ liệu từ form.");
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error(
        "Apps Script chưa được liên kết với Google Sheets cần nhận dữ liệu.",
      );
    }

    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      throw new Error('Không tìm thấy tab "' + SHEET_NAME + '".');
    }

    ensureHeaders(sheet);

    const data = e.parameter;
    const row = [
      new Date(),
      safeCell(data["agencyName"]),
      safeCell(data["shortName"]),
      safeCell(data["decisionMaker"]),
      safeCell(data["phone"]),
      safeCell(data["salesCount"]),
      safeCell(data["source_url"]),
      safeCell(data["referrer"]),
      safeCell(data["utm_source"]),
      safeCell(data["utm_medium"]),
      safeCell(data["utm_campaign"]),
      safeCell(data["utm_content"]),
      safeCell(data["utm_term"]),
      safeCell(data["fbclid"]),
    ];

    sheet.appendRow(row);

    return jsonResponse({
      result: "success",
      row: sheet.getLastRow(),
      agencyName: data["agencyName"] || "",
    });
  } catch (error) {
    console.error(error);
    return jsonResponse({
      result: "error",
      message: error.message || String(error),
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
}

function safeCell(value) {
  const text = String(value || "").trim();

  // Ngăn dữ liệu người dùng bị Google Sheets hiểu thành công thức.
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
