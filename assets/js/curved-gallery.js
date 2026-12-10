/**
 * ==========================================================================
 * KHIL 3D CURVED HORIZON GALLERY CONTROLLER (CONCAVE U-SHAPE PERSPECTIVE)
 * Self-contained Script - Left & Right Ends: Bigger | Center: Smaller
 * Can be included on any page via:
 * <script defer src="assets/js/curved-gallery.js"></script>
 * ==========================================================================
 */

(function () {
    'use strict';

    function initCurvedGallery() {
        const section = document.getElementById('gallery');
        const viewport = document.getElementById('galleryViewport');
        const track = document.getElementById('galleryTrack');
        const prevBtn = document.getElementById('galleryPrevBtn');
        const nextBtn = document.getElementById('galleryNextBtn');

        if (!section || !viewport || !track) return;

        // Prevent double initialization
        if (track.dataset.curvedGalleryInitialized === 'true') return;
        track.dataset.curvedGalleryInitialized = 'true';

        // 1. Prepare Cards and Seamless Loop Clones
        const originalCards = Array.from(track.querySelectorAll('.khil-gallery-card'));
        const numOriginals = originalCards.length;
        if (numOriginals === 0) return;

        originalCards.forEach(card => {
            card.querySelectorAll('img').forEach(img => {
                img.loading = 'eager';
                img.decoding = 'async';
            });
        });

        // Set 0: Left clone set for backward seamless loop
        const cloneFragment1 = document.createDocumentFragment();
        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
            cloneFragment1.appendChild(clone);
        });
        track.appendChild(cloneFragment1);

        // Set 2: Right clone set for forward seamless loop
        const cloneFragment2 = document.createDocumentFragment();
        originalCards.forEach(card => {
            const clone = card.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            clone.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
            cloneFragment2.appendChild(clone);
        });
        track.appendChild(cloneFragment2);

        // Query all 3 sets of cards
        const allCards = Array.from(track.querySelectorAll('.khil-gallery-card'));
        const allInners = Array.from(track.querySelectorAll('.gallery-card-inner'));
        const totalCards = allCards.length;

        // 2. Metrics & Layout Measurement
        let cardWidth = 250;
        let cardGap = 12;
        let cardStep = 262;
        let singleSetWidth = numOriginals * cardStep;
        let trackPaddingLeft = 30;
        let viewportWidth = viewport.offsetWidth || window.innerWidth;
        let centerBaseX = 0;

        function measure() {
            if (!allCards.length) return;
            viewportWidth = viewport.offsetWidth || window.innerWidth;

            const measuredWidth = allCards[0].offsetWidth;
            if (measuredWidth > 40) {
                cardWidth = measuredWidth;
            }

            const style = window.getComputedStyle(track);
            const computedGap = parseFloat(style.columnGap || style.gap);
            cardGap = !isNaN(computedGap) ? computedGap : 12;

            const computedPad = parseFloat(style.paddingLeft);
            trackPaddingLeft = !isNaN(computedPad) ? computedPad : 30;

            cardStep = cardWidth + cardGap;
            singleSetWidth = numOriginals * cardStep;

            // Center of the middle set
            centerBaseX = (viewportWidth * 0.5) - (trackPaddingLeft + (numOriginals * cardStep) + (cardWidth * 0.5));
        }

        measure();
        window.addEventListener('resize', measure, { passive: true });
        window.addEventListener('load', measure, { passive: true });

        // Center initially on middle set
        let currentX = centerBaseX;
        let targetX = currentX;
        let isDragging = false;
        let startX = 0;
        let dragOriginX = 0;
        let dragVelocity = 0;
        let lastDragX = 0;
        let lastDragTime = performance.now();

        // 3. Dynamic Concave U-Curve & Horizontal Compaction
        function update3DTransforms() {
            const vpCenter = viewportWidth * 0.5;
            const radius = Math.max(cardStep * 3.2, viewportWidth * 0.42);

            for (let i = 0; i < totalCards; i++) {
                const card = allCards[i];
                const inner = allInners[i];
                if (!card || !inner) continue;

                // Center of card relative to viewport left edge
                const cardCenter = trackPaddingLeft + (i * cardStep) + (cardWidth * 0.5) + currentX;
                const distFromCenter = cardCenter - vpCenter;
                const absDist = Math.abs(distFromCenter);
                const norm = absDist / (radius || 1);
                const clampedNorm = Math.min(1.0, norm);

                // Smooth Hann cosine window: 1.0 at center, 0.0 at edge of radius
                const intensity = 0.5 + 0.5 * Math.cos(clampedNorm * Math.PI);

                // Concave U-Shape Scale:
                // Center cards are smaller (~0.68 height), left & right ends are bigger (~1.12 height)
                const scaleY = 1.12 - intensity * 0.44;
                const scaleX = 1.05 - intensity * 0.19;

                // Inward Horizontal Compaction Shift:
                // Pulls adjacent cards inward to keep gap between center cards snug (~18px - 22px)
                const pullFactor = cardWidth * 0.18;
                const shiftX = distFromCenter !== 0 
                    ? -Math.sign(distFromCenter) * Math.sin(clampedNorm * Math.PI) * pullFactor 
                    : 0;

                // Stacking layer: outer larger cards frame the center
                const zIndex = Math.round((1.0 - intensity) * 30) + 1;

                // Edge fade at extreme viewport borders
                const screenDist = absDist / (viewportWidth * 0.5);
                const edgeOverflow = Math.max(0, screenDist - 0.88);
                const opacity = Math.max(0, Math.min(1, 1 - edgeOverflow * 3.0));

                // Apply transform
                inner.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
                inner.style.opacity = opacity.toFixed(2);
                card.style.zIndex = zIndex;

                if (intensity > 0.85) {
                    card.classList.add('is-center');
                } else {
                    card.classList.remove('is-center');
                }
            }
        }

        // 4. Continuous Ambient Auto-Scroll Loop (No scroll-on-page-scroll)
        let lastFrameTime = performance.now();
        const autoSpeed = 0.55; // Constant smooth glide pace

        function render(now) {
            const dt = Math.min((now - lastFrameTime) / 1000, 0.08);
            lastFrameTime = now;

            // Pure auto-scroll: continuously moves right-to-left
            // Only pauses while user is actively grabbing and dragging
            if (!isDragging) {
                targetX -= autoSpeed * (dt * 60);
            }

            // Exponential smoothing
            const decay = isDragging ? 18 : 8.5;
            const damping = 1 - Math.exp(-decay * dt);
            currentX += (targetX - currentX) * damping;

            // Seamless infinite loop wrapping
            if (singleSetWidth > 0) {
                while (currentX <= centerBaseX - singleSetWidth) {
                    currentX += singleSetWidth;
                    targetX += singleSetWidth;
                }
                while (currentX >= centerBaseX + singleSetWidth) {
                    currentX -= singleSetWidth;
                    targetX -= singleSetWidth;
                }
            }

            // Apply translation to track
            track.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;

            // Update concave transforms
            update3DTransforms();

            requestAnimationFrame(render);
        }

        requestAnimationFrame(render);

        // 5. User Drag & Touch Swipe Controls
        let hasMoved = false;

        viewport.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            isDragging = true;
            hasMoved = false;
            viewport.classList.add('is-dragging');
            startX = e.pageX;
            lastDragX = e.pageX;
            dragOriginX = targetX;
            dragVelocity = 0;
            lastDragTime = performance.now();
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            if (Math.abs(e.pageX - startX) > 6) {
                hasMoved = true;
            }
            const now = performance.now();
            const dt = Math.max((now - lastDragTime) / 1000, 0.001);
            const deltaX = e.pageX - lastDragX;
            dragVelocity = (deltaX / dt) * 0.016;
            lastDragX = e.pageX;
            lastDragTime = now;

            targetX = dragOriginX + (e.pageX - startX) * 1.15;
        }, { passive: true });

        window.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            viewport.classList.remove('is-dragging');
            targetX += dragVelocity * 6;
        });

        // Touch Swipe
        viewport.addEventListener('touchstart', (e) => {
            isDragging = true;
            hasMoved = false;
            viewport.classList.add('is-dragging');
            startX = e.touches[0].pageX;
            lastDragX = e.touches[0].pageX;
            dragOriginX = targetX;
            dragVelocity = 0;
            lastDragTime = performance.now();
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging || !e.touches[0]) return;
            if (Math.abs(e.touches[0].pageX - startX) > 6) {
                hasMoved = true;
            }
            const now = performance.now();
            const dt = Math.max((now - lastDragTime) / 1000, 0.001);
            const deltaX = e.touches[0].pageX - lastDragX;
            dragVelocity = (deltaX / dt) * 0.016;
            lastDragX = e.touches[0].pageX;
            lastDragTime = now;

            targetX = dragOriginX + (e.touches[0].pageX - startX) * 1.15;
        }, { passive: true });

        window.addEventListener('touchend', () => {
            if (!isDragging) return;
            isDragging = false;
            viewport.classList.remove('is-dragging');
            targetX += dragVelocity * 6;
        });

        // Click on any card to glide it to center
        allCards.forEach((card, index) => {
            card.addEventListener('click', () => {
                if (hasMoved) return;
                const cardCenter = trackPaddingLeft + (index * cardStep) + (cardWidth * 0.5) + currentX;
                const distFromCenter = cardCenter - (viewportWidth * 0.5);
                if (Math.abs(distFromCenter) > 20) {
                    targetX -= distFromCenter;
                }
            });
        });

        // Prev & Next Buttons
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                targetX += cardStep;
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                targetX -= cardStep;
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCurvedGallery);
    } else {
        initCurvedGallery();
    }
})();
