javascript:(() => {
    const frames = document.querySelectorAll('.fotorama__stage__frame');
    const urls = [];

    frames.forEach(frame => {
        // Priority 1: Use the 'href' attribute on the frame (this is the original full-size URL!)
        const href = frame.getAttribute('href');
        if (href && href.includes('cdn.speedsize.com') && !href.includes('/w_')) {
            urls.push(href);
            return;
        }

        // Priority 2: Fallback to img[src] and clean the resizing params
        const img = frame.querySelector('img.fotorama__img');
        if (img) {
            let src = img.src || img.getAttribute('data-src') || '';
            if (src.includes('cdn.speedsize.com')) {
                const clean = src.split('/w_')[0]; // removes /w_650,h_650,... junk
                if (clean && !urls.includes(clean)) {
                    urls.push(clean);
                }
            }
        }
    });

    // Remove duplicates and filter out video frames
    const uniqueUrls = [...new Set(urls.filter(url => url && url.match(/\.(jpg|jpeg|png|gif|webp)$/i)))];

    if (uniqueUrls.length === 0) {
        return alert('No carousel images found! Make sure the gallery is loaded and visible.');
    }

    const html = `<!DOCTYPE html>
<html><head><title>Air Design - Carousel Only</title>
<style>
  body{font-family:Arial,sans-serif;background:#000;color:#fff;padding:40px;text-align:center;}
  h1{font-size:2em;margin-bottom:30px;}
  img{max-width:94vw;max-height:85vh;margin:20px auto;display:block;border:3px solid #444;border-radius:12px;box-shadow:0 0 30px rgba(0,150,255,0.3);}
</style>
</head><body>
<h1>${document.title.split('|')[0].trim()}</h1>
${uniqueUrls.map(url => `<img src="${url}" loading="lazy"><br>`).join('')}
</body></html>`;

    navigator.clipboard.writeText(html).then(() => {
        alert(`Success! ${uniqueUrls.length} carousel image(s) copied!\n\nPaste → Save as output.html → Run downloader`);
    }).catch(() => {
        prompt(`Copy this HTML (${uniqueUrls.length} images):`, html);
    });

    console.log('Carousel-only URLs:', uniqueUrls);
})();