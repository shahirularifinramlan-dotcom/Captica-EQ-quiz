function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Executive Excellence EQ Booth Quiz')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
