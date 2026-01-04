// Lightbox and per-section gallery
document.addEventListener('DOMContentLoaded', function () {
    const openButtons = Array.from(document.querySelectorAll('.open-gallery'));
    const lightbox = document.getElementById('lightbox');
    const lbImage = document.querySelector('.lb-image');
    const lbCaption = document.querySelector('.lb-caption');
    const lbThumbs = document.querySelector('.lb-thumbs');
    const lbPrev = document.querySelector('.lb-prev');
    const lbNext = document.querySelector('.lb-next');
    const lbClose = document.querySelector('.lb-close');
    const lbBackdrop = document.querySelector('.lightbox-backdrop');

    let images = [];
    let current = 0;

    function parseGalleryString(s) {
        return s.split(',').map(x => x.trim()).filter(Boolean);
    }

    function openLightbox(imgs, startIndex) {
        images = imgs.slice();
        current = Math.max(0, Math.min(startIndex || 0, images.length - 1));
        populateThumbs();
        showImage(current);
        lightbox.classList.remove('hidden');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.add('hidden');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function showImage(i) {
        if (!images.length) return;
        current = (i + images.length) % images.length;
        lbImage.src = images[current];
        lbImage.alt = images[current];
        lbCaption.textContent = images[current].split('/').pop();
        updateActiveThumb();
    }

    function populateThumbs() {
        lbThumbs.innerHTML = '';
        images.forEach((src, idx) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = src;
            img.dataset.index = idx;
            img.addEventListener('click', () => { showImage(idx); });
            lbThumbs.appendChild(img);
        });
    }

    function updateActiveThumb() {
        const imgs = Array.from(lbThumbs.querySelectorAll('img'));
        imgs.forEach(i => i.classList.remove('active'));
        const active = lbThumbs.querySelector('img[data-index="' + current + '"]');
        if (active) active.classList.add('active');
    }

    // wire buttons
    openButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const g = btn.getAttribute('data-gallery') || '';
            const imgs = g ? parseGalleryString(g) : [];
            if (imgs.length) openLightbox(imgs, 0);
        });
    });

    // controls
    if (lbPrev) lbPrev.addEventListener('click', () => showImage(current - 1));
    if (lbNext) lbNext.addEventListener('click', () => showImage(current + 1));
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);

    // keyboard
    document.addEventListener('keydown', function (e) {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showImage(current - 1);
        if (e.key === 'ArrowRight') showImage(current + 1);
    });
});
