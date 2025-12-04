// download-carousel-only.js
const fs = require('fs');
const path = require('path');
const https = require('https');
const readline = require('readline');

const htmlFilePath = path.join(__dirname, 'output.html');

if (!fs.existsSync(htmlFilePath)) {
    console.error("output.html not found in this folder!");
    process.exit(1);
}

const html = fs.readFileSync(htmlFilePath, 'utf-8');

// This regex grabs clean full-size URLs from <img src="..."> (no /w_ params)
const urls = [...html.matchAll(/src="(https:\/\/cdn\.speedsize\.com[^"]+?\.(?:jpg|jpeg|png|webp)(?![^"]*\/w_))"/gi)]
    .map(m => m[1]);

if (urls.length === 0) {
    console.error("No clean carousel image URLs found. Did you use the new bookmarklet?");
    process.exit(1);
}

console.log(`Found ${urls.length} carousel images (full resolution)\n`);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('Folder name: ', (name) => {
    rl.close();

    const folder = path.join(__dirname, name.trim() || 'AirDesign_Carousel');
    fs.mkdirSync(folder, { recursive: true });

    console.log(`Downloading to: ${folder}\n`);

    urls.forEach((url, i) => {
        const ext = path.extname(new URL(url).pathname).split('?')[0] || '.jpg';
        const filename = `${name}_${String(i + 1).padStart(2, '0')}${ext}`;
        const filePath = path.join(folder, filename);

        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
            if (res.statusCode !== 200) {
                console.error(`Failed ${filename} [${res.statusCode}]`);
                res.resume();
                return;
            }
            const file = fs.createWriteStream(filePath);
            res.pipe(file);
            file.on('finish', () => file.close(() => console.log(`Saved: ${filename}`)));
        }).on('error', err => {
            console.error(`Error ${filename}: ${err.message}`);
            fs.unlink(filePath, () => { });
        });
    });

    console.log(`\nDownload started for ${urls.length} files...`);
});