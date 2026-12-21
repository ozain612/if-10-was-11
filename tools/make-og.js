const { chromium } = require("playwright");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

(async function () {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(__dirname, "og.html")).href);
  await page.screenshot({ path: path.join(__dirname, "..", "og.png") });
  await browser.close();
})().catch(function (error) { console.error(error); process.exit(1); });
