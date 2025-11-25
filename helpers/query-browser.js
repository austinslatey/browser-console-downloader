// SUMMIT RACING – UNIVERSAL IMAGE EXTRACTOR (1 or 100+ images – ALWAYS works)
(() => {
    let urls = [];

    // CASE 1: Big Media Modal is open (Slick carousel or single image inside)
    const modal = document.getElementById('MediaModal');
    if (modal) {
        // Grab ALL images inside modal – including zoom duplicates
        const modalImages = [...modal.querySelectorAll('img')]
            .map(img => img.src)
            .filter(src => src && src.includes('static.summitracing.com/global/images/prod/xlarge/'));

        urls = [...new Set(modalImages)]; // dedupe
    }

    // CASE 2: Modal not open OR only one image on page (fallback)
    if (urls.length === 0) {
        const pageImages = [...document.querySelectorAll('.upsell-images-container img, .image-container img')]
            .map(img => img.src || img.getAttribute('data-src') || img.getAttribute('src'))
            .filter(src => src && src.includes('static.summitracing.com/global/images/prod/xlarge/'));

        urls = [...new Set(pageImages)];
    }

    // FINAL FAILSAFE: If still nothing, try any xlarge image on page
    if (urls.length === 0) {
        const anyXlarge = [...document.querySelectorAll('img')]
            .map(img => img.src)
            .filter(src => src && src.includes('xlarge'));
        urls = [...new Set(anyXlarge)];
    }

    if (urls.length === 0) {
        return alert('No full-size images found! Make sure you clicked an image to open the modal, or are on a product page.');
    }

    const html = `<!DOCTYPE html>
<html><head><title>Summit Racing Images</title>
<style>body{font-family:Arial;background:#f4f4f4;padding:20px;}img{max-width:90vw;max-height:80vh;margin:20px auto;display:block;border:2px solid #333;border-radius:8px;}</style>
</head><body>
${urls.map(url => `<img src="${url}" loading="lazy"><br>`).join('')}
</body></html>`;

    navigator.clipboard.writeText(html).then(() => {
        alert(`SUCCESS! Copied ${urls.length} image(s) to clipboard!\n\n→ Paste into a new tab or save as .html to view all full-size images.`);
        console.log('Extracted URLs:', urls);
    }).catch(() => {
        prompt(`Copy this HTML gallery (${urls.length} images):`, html);
    });
})();