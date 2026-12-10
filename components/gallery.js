/**
 * ==========================================================================
 * KHIL 3D CURVED HORIZON GALLERY COMPONENT LOADER
 * Automatically injects the gallery section, stylesheet, and controller script
 * Usage in ANY HTML file:
 *   Place <div id="khil-gallery-mount"></div> where you want the gallery,
 *   and add: <script src="components/gallery.js"></script>
 *   (Or paste the HTML from components/gallery-section.html directly!)
 * ==========================================================================
 */

(function () {
    'use strict';

    // 1. Ensure CSS stylesheet is loaded
    if (!document.querySelector('link[href*="curved-gallery.css"]') && !document.querySelector('link[href*="khil-gallery.css"]')) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'assets/css/curved-gallery.css';
        document.head.appendChild(link);
    }

    // 2. HTML Markup
    var galleryMarkup = `
    <section class="khil-gallery-section" id="gallery" aria-labelledby="gallery-title">
        <div class="khil-gallery-container">
            <div class="khil-bento-pill">
                <i class="fa-solid fa-crown"></i>
                <span>Our Association</span>
            </div>
            <div class="khil-gallery-header">
                <h2 class="khil-gallery-title" id="gallery-title">
                    Hospitality to elevate your<br><span class="khil-hero-01-text-gradient">journey forward</span>
                </h2>
                <div class="khil-gallery-header-right">
                    <p class="khil-gallery-desc">
                        Curating iconic eco-conscious luxury, historic fortresses, and royal heritage beach retreats across India.
                    </p>
                    <div class="khil-gallery-nav-arrows">
                        <button type="button" class="gallery-nav-btn prev" id="galleryPrevBtn" aria-label="Previous image">
                            <i class="fa-solid fa-arrow-left"></i>
                        </button>
                        <button type="button" class="gallery-nav-btn next" id="galleryNextBtn" aria-label="Next image">
                            <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="khil-gallery-viewport" id="galleryViewport">
            <div class="khil-gallery-track" id="galleryTrack">
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/1.jpg" alt="Showcase 1" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/2.jpg" alt="Showcase 2" loading="eager" style="object-position: center top;"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/3.jpg" alt="Showcase 3" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/4.jpg" alt="Showcase 4" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/5.jpg" alt="Showcase 5" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/6.jpg" alt="Showcase 6" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/7.jpg" alt="Showcase 7" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/8.jpg" alt="Showcase 8" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/9.jpg" alt="Showcase 9" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/10.jpg" alt="Showcase 10" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/11.jpg" alt="Showcase 11" loading="eager"></div></div>
                <div class="khil-gallery-card"><div class="gallery-card-inner"><img src="assets/img/media/12.jpg" alt="Showcase 12" loading="eager"></div></div>
            </div>
        </div>
    </section>
    `;

    function mount() {
        var mountPoint = document.getElementById('khil-gallery-mount');
        if (mountPoint) {
            mountPoint.outerHTML = galleryMarkup;
        } else if (!document.getElementById('gallery')) {
            // If script is placed directly in body, insert before the script tag
            var currentScript = document.currentScript;
            if (currentScript && currentScript.parentNode) {
                var temp = document.createElement('div');
                temp.innerHTML = galleryMarkup;
                currentScript.parentNode.insertBefore(temp.firstElementChild, currentScript);
            }
        }

        // Load controller script if not already present
        if (!document.querySelector('script[src*="curved-gallery.js"]') && !document.querySelector('script[src*="khil-gallery.js"]')) {
            var script = document.createElement('script');
            script.defer = true;
            script.src = 'assets/js/curved-gallery.js';
            document.body.appendChild(script);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
})();
