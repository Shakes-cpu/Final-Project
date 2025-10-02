document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('project-gallery');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    if (gallery && lightbox && lightboxImg) {
        gallery.addEventListener('click', (e) => {
            const target = e.target;
            if (target && target.tagName === 'IMG') {
                lightboxImg.src = target.src;
                lightbox.style.display = 'flex';
            }
        });
        lightbox.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });
    }
});


