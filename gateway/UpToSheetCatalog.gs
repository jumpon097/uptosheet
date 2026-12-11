// Add this file to the existing excel2sheet project.
// In doPost, immediately AFTER verifyToken_(request.token), add:
// if (request.action === "listJobs") return json_(upToSheetCatalog_());
function upToSheetCatalog_() {
  return {ok:true, jobs:Object.entries(DCP_DESTINATIONS).map(([key,d])=>({
    key:key, fileName:d.fileName || "", jobName:d.jobName || "",
    spreadsheetId:d.spreadsheetId, sheetName:d.sheetName, gid:d.targetGid != null ? d.targetGid : (d.sheetId != null ? d.sheetId : null),
    mode:d.mode, maxCols:d.maxCols || null, allowedModes:d.allowedModes || [d.mode],
    clientJob:d.clientJob || null
  }))};
}
