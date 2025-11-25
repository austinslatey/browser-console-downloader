// download-summit-images.js
// Paste your Summit Racing HTML gallery below and run with Node.js

const fs = require('fs');
const path = require('path');
const https = require('https');
const readline = require('readline');

// ==== PASTE YOUR HTML GALLERY HERE (from the browser prompt) ====
const htmlGallery = `
<!DOCTYPE html>
<html><head><title>Summit Images</title><style>img {max-width: 300px; margin: 10px; border: 1px solid #ccc;}</style></head>
<body><img src="https://static.summitracing.com/global/images/prod/xlarge/rou-51751_rf_xl.jpg" alt="Product Image"><img src="https://static.summitracing.com/global/images/prod/xlarge/rou-51751_xz_xl.jpg" alt="Product Image"><img src="https://static.summitracing.com/global/images/prod/xlarge/rou-51751_yx_xl.jpg" alt="Product Image"><img src="https://static.summitracing.com/global/images/prod/xlarge/rou-51751_wq_xl.jpg" alt="Product Image"><img src="https://static.summitracing.com/global/images/prod/xlarge/rou-51751_xl.jpg" alt="Product Image"> </body></html>
`.trim();

// Extract all image URLs from the HTML
const urls = [...htmlGallery.matchAll(/src="(https:\/\/static\.summitracing\.com\/global\/images\/prod\/xlarge\/[^"]+)"/g)]
  .map(m => m[1]);

if (urls.length === 0) {
  console.error("No image URLs found! Check your HTML.");
  process.exit(1);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question(`Found ${urls.length} images!\nEnter base part number/name: `, (baseInput) => {
  const baseName = (baseInput.trim() || "part") + "_Rough-Country_Waldoch";
  rl.close();

  console.log(`\nDownloading ${urls.length} images as:\n${baseName}.jpg, ${baseName}_1.jpg, etc...\n`);

  urls.forEach((url, index) => {
    const suffix = index === 0 ? "" : `_${index}`;
    const filename = `${baseName}${suffix}.jpg`;
    const filePath = path.join(__dirname, filename);

    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        console.error(`Failed ${filename} (status ${response.statusCode})`);
        return;
      }
      const file = fs.createWriteStream(filePath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Saved: ${filename}`);
      });
    }).on('error', (err) => {
      console.error(`Error downloading ${filename}:`, err.message);
    });
  });

  console.log("\nDownload started — check this folder when done!");
});