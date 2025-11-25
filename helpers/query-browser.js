// EXTRACT & COPY ALL MODAL IMAGES AS HTML GALLERY (100% works – no tab limits!)
(() => {
    const urls = [...new Set(
        [...document.querySelectorAll('#MediaModal .slick-slide img')]
            .map(img => img.src)
            .filter(src => src && src.includes('static.summitracing.com/global/images/prod/xlarge/'))
    )];

    if (urls.length === 0) return alert('No images found – make sure modal is open!');

    const html = `
<!DOCTYPE html>
<html><head><title>Summit Images</title><style>img {max-width: 300px; margin: 10px; border: 1px solid #ccc;}</style></head>
<body>${urls.map(url => `<img src="${url}" alt="Product Image">`).join('')} </body></html>`;

    navigator.clipboard.writeText(html).then(() => {
        alert(`Copied gallery for ${urls.length} images! Paste into a new tab to view/save all.`);
        console.log('URLs:', urls); // for debugging
    }).catch(err => {
        console.error('Clipboard failed:', err);
        prompt('Copy this HTML manually:', html);
    });
})();