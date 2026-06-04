function doPost(e){
var sheet=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Absensi');
var data=JSON.parse(e.postData.contents);

sheet.appendRow([
new Date(),
data.nama,
data.outlet,
data.status,
data.lat,
data.lng,
data.foto
]);

return ContentService.createTextOutput(JSON.stringify({success:true}))
.setMimeType(ContentService.MimeType.JSON);
}