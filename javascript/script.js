// Carousel (only runs on pages with #carouselImage)
(function initCarousel(){
    const img = document.getElementById("carouselImage");
    if (!img) return;

    const images = [
        "images/lisa-anna-Bj5JEpzOJUI-unsplash.jpg",
        "images/rawkkim-g_TyRXlq-8g-unsplash.jpg",
        "images/marcel-strauss-CybeDUWowgw-unsplash.jpg",
        "images/rawkkim-g_TyRXlq-8g-unsplash.jpg",
        "images/pexels-heyho-6434595.jpg"
    ];

    let currentIndex = 0;

    function showImage(){
        img.src = images[currentIndex];
    }

    function nextImage(){
        currentIndex = (currentIndex + 1) % images.length;
        showImage();
    }

    showImage();
    setInterval(nextImage, 3000);
})();

