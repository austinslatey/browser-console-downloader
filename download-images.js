// download-images.js
// Reads output.html → prompts once → downloads all images with perfect names

const fs = require('fs');
const path = require('path');
const https = require('https');
const readline = require('readline');

const htmlFilePath = path.join(__dirname, 'output.html');

if (!fs.existsSync(htmlFilePath)) {
    console.error("output.html not found! Create it in this folder and paste the copied HTML.");
    process.exit(1);
}

const htmlContent = fs.readFileSync(htmlFilePath, 'utf-8');

const urls = [...htmlContent.matchAll(/src="(https:\/\/static\.summitracing\.com[^"]+\.jpg)"/g)]
    .map(m => m[1]);

if (urls.length === 0) {
    console.error("No image URLs found in output.html! Make sure you pasted the correct HTML.");
    process.exit(1);
}

console.log(`Found ${urls.length} images in output.html\n`);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(`Enter base part number/name (e.g. 51751): `, (input) => {
    rl.close();

    const baseInput = input.trim() || "part";
    const baseName = baseInput + "_Rough-Country_Waldoch";

    console.log(`\nStarting download of ${urls.length} images:\n`);

    urls.forEach((url, i) => {
        const suffix = i === 0 ? "" : `_${i}`;
        const filename = `${baseName}${suffix}.jpg`;
        const filePath = path.join(__dirname, filename);

        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            if (res.statusCode !== 200) {
                console.error(`Failed ${filename} (${res.statusCode})`);
                return;
            }
            const file = fs.createWriteStream(filePath);
            res.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`Saved: ${filename}`);
            });
        }).on('error', (err) => {
            console.error(`Error ${filename}:`, err.message);
        });
    });

    console.log(`\nDownload in progress... All files will appear in this folder.`);
});