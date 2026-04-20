/* ============================================
   REVIEWS — Carrusel + Formulario de Opiniones
   Guarda comentarios en localStorage
   ============================================ */
(function () {
    'use strict';

    const STORAGE_KEY = 'ti_reviews';
    const track = document.getElementById('reviewsTrack');
    const dotsContainer = document.getElementById('reviewsDots');
    const form = document.getElementById('reviewForm');
    if (!track || !form) return;

    const prevBtn = document.querySelector('.carousel-btn--prev');
    const nextBtn = document.querySelector('.carousel-btn--next');

    // ========== STAR RATING ==========
    const starContainer = document.getElementById('starRating');
    const starLabel = document.getElementById('starLabel');
    const stars = starContainer.querySelectorAll('.star-rating-star');
    const starLabels = ['', 'Malo', 'Regular', 'Bueno', 'Muy bueno', '¡Excelente!'];
    let selectedRating = 0;

    stars.forEach(function (star) {
        star.addEventListener('mouseenter', function () {
            var val = parseInt(this.dataset.value);
            highlightStars(val);
            starLabel.textContent = starLabels[val];
        });

        star.addEventListener('mouseleave', function () {
            highlightStars(selectedRating);
            starLabel.textContent = selectedRating ? starLabels[selectedRating] : 'Selecciona';
        });

        star.addEventListener('click', function () {
            selectedRating = parseInt(this.dataset.value);
            highlightStars(selectedRating);
            starLabel.textContent = starLabels[selectedRating];
        });
    });

    function highlightStars(count) {
        stars.forEach(function (s) {
            var val = parseInt(s.dataset.value);
            s.classList.toggle('active', val <= count);
            s.classList.toggle('hovered', val <= count);
        });
    }

    // ========== CHAR COUNT ==========
    var reviewText = document.getElementById('reviewText');
    var charCount = document.getElementById('reviewCharCount');
    if (reviewText && charCount) {
        reviewText.addEventListener('input', function () {
            charCount.textContent = this.value.length;
        });
    }

    // ========== LOCAL STORAGE ==========
    function getSavedReviews() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveReview(review) {
        var reviews = getSavedReviews();
        reviews.push(review);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    }

    // ========== RENDER SAVED REVIEWS ==========
    function createReviewCard(review) {
        var card = document.createElement('div');
        card.className = 'testimonial-card carousel-slide review-new';

        var starsHtml = '';
        for (var i = 0; i < 5; i++) {
            starsHtml += '<span class="material-symbols-outlined">' +
                (i < review.rating ? 'star' : 'star') + '</span>';
        }

        // Sanitize text to prevent XSS
        var div = document.createElement('div');
        div.textContent = review.name;
        var safeName = div.innerHTML;
        div.textContent = review.role || '';
        var safeRole = div.innerHTML;
        div.textContent = review.text;
        var safeText = div.innerHTML;

        var initials = safeName.split(' ').map(function (w) { return w[0]; }).join('').toUpperCase().slice(0, 2);

        var colors = [
            { bg: 'bg-primary-10 text-primary' },
            { bg: 'bg-gold-10 text-gold' },
            { bg: 'bg-secondary-10 text-secondary' },
        ];
        var colorClass = colors[Math.floor(Math.random() * colors.length)].bg;

        // Dim inactive stars
        var starsFullHtml = '';
        for (var j = 0; j < 5; j++) {
            var starStyle = j < review.rating
                ? ''
                : ' style="opacity:0.2"';
            starsFullHtml += '<span class="material-symbols-outlined"' + starStyle + '>star</span>';
        }

        card.innerHTML =
            '<div class="testimonial-stars">' + starsFullHtml + '</div>' +
            '<blockquote>"' + safeText + '"</blockquote>' +
            '<div class="testimonial-author">' +
                '<div class="testimonial-avatar ' + colorClass + '">' + initials + '</div>' +
                '<div class="testimonial-author-info">' +
                    '<span class="name">' + safeName + '</span>' +
                    '<span class="role">' + (safeRole || 'Cliente') + '</span>' +
                '</div>' +
            '</div>';

        return card;
    }

    function loadSavedReviews() {
        var reviews = getSavedReviews();
        reviews.forEach(function (review) {
            var card = createReviewCard(review);
            card.classList.remove('review-new');
            track.appendChild(card);
        });
    }

    loadSavedReviews();

    // ========== CAROUSEL ==========
    var currentIndex = 0;

    function getSlidesPerView() {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    }

    function getTotalSlides() {
        return track.querySelectorAll('.carousel-slide').length;
    }

    function getMaxIndex() {
        return Math.max(0, getTotalSlides() - getSlidesPerView());
    }

    function updateCarousel() {
        var perView = getSlidesPerView();
        var pct = (100 / perView) * currentIndex;
        track.style.transform = 'translateX(-' + pct + '%)';
        updateDots();
    }

    function updateDots() {
        dotsContainer.innerHTML = '';
        var total = getTotalSlides();
        var perView = getSlidesPerView();
        var dotCount = Math.max(1, total - perView + 1);

        for (var i = 0; i < dotCount; i++) {
            var dot = document.createElement('button');
            dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
            dot.setAttribute('aria-label', 'Ir a opinión ' + (i + 1));
            dot.dataset.index = i;
            dot.addEventListener('click', function () {
                currentIndex = parseInt(this.dataset.index);
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    }

    prevBtn.addEventListener('click', function () {
        currentIndex = Math.max(0, currentIndex - 1);
        updateCarousel();
    });

    nextBtn.addEventListener('click', function () {
        currentIndex = Math.min(getMaxIndex(), currentIndex + 1);
        updateCarousel();
    });

    // Touch swipe support
    var touchStartX = 0;
    var touchEndX = 0;
    track.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    track.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                currentIndex = Math.min(getMaxIndex(), currentIndex + 1);
            } else {
                currentIndex = Math.max(0, currentIndex - 1);
            }
            updateCarousel();
        }
    }, { passive: true });

    window.addEventListener('resize', function () {
        if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
        updateCarousel();
    });

    // Auto-play carousel
    var autoPlay = setInterval(function () {
        if (currentIndex >= getMaxIndex()) {
            currentIndex = 0;
        } else {
            currentIndex++;
        }
        updateCarousel();
    }, 5000);

    // Pause on hover
    track.addEventListener('mouseenter', function () { clearInterval(autoPlay); });
    track.addEventListener('mouseleave', function () {
        autoPlay = setInterval(function () {
            if (currentIndex >= getMaxIndex()) {
                currentIndex = 0;
            } else {
                currentIndex++;
            }
            updateCarousel();
        }, 5000);
    });

    // Init
    updateCarousel();

    // ========== FORM SUBMIT ==========
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = document.getElementById('reviewName').value.trim();
        var role = document.getElementById('reviewRole').value.trim();
        var text = reviewText.value.trim();

        if (!name || !text) return;
        if (selectedRating === 0) {
            starLabel.textContent = '⚠️ ¡Selecciona estrellas!';
            starLabel.style.color = '#f87171';
            setTimeout(function () {
                starLabel.style.color = '';
                starLabel.textContent = 'Selecciona';
            }, 2000);
            return;
        }

        var review = {
            name: name,
            role: role,
            text: text,
            rating: selectedRating,
            date: new Date().toISOString(),
        };

        // Save to localStorage
        saveReview(review);

        // Add card to carousel
        var card = createReviewCard(review);
        track.appendChild(card);

        // Slide to new review
        currentIndex = getMaxIndex();
        updateCarousel();

        // Show success
        var formWrapper = document.querySelector('.review-form-wrapper');
        var originalContent = form.innerHTML;
        form.innerHTML = '<div class="review-success">' +
            '<span class="material-symbols-outlined" style="font-size:2.5rem;display:block;margin-bottom:0.5rem">check_circle</span>' +
            '¡Gracias por tu opinión, ' + name.split(' ')[0] + '! 🎉<br>' +
            '<span style="font-size:0.85rem;font-weight:400;color:var(--color-text-secondary)">Tu comentario ya es visible en el carrusel.</span>' +
        '</div>';

        // Reset form after delay
        setTimeout(function () {
            form.innerHTML = originalContent;
            selectedRating = 0;
            rebindFormEvents();
        }, 3500);
    });

    function rebindFormEvents() {
        // Re-bind star rating
        var newStars = document.querySelectorAll('#starRating .star-rating-star');
        var newLabel = document.getElementById('starLabel');
        selectedRating = 0;

        newStars.forEach(function (star) {
            star.addEventListener('mouseenter', function () {
                var val = parseInt(this.dataset.value);
                newStars.forEach(function (s) {
                    var v = parseInt(s.dataset.value);
                    s.classList.toggle('active', v <= val);
                    s.classList.toggle('hovered', v <= val);
                });
                newLabel.textContent = starLabels[val];
            });
            star.addEventListener('mouseleave', function () {
                newStars.forEach(function (s) {
                    var v = parseInt(s.dataset.value);
                    s.classList.toggle('active', v <= selectedRating);
                    s.classList.toggle('hovered', v <= selectedRating);
                });
                newLabel.textContent = selectedRating ? starLabels[selectedRating] : 'Selecciona';
            });
            star.addEventListener('click', function () {
                selectedRating = parseInt(this.dataset.value);
                newStars.forEach(function (s) {
                    var v = parseInt(s.dataset.value);
                    s.classList.toggle('active', v <= selectedRating);
                    s.classList.toggle('hovered', v <= selectedRating);
                });
                newLabel.textContent = starLabels[selectedRating];
            });
        });

        // Re-bind char count
        var newText = document.getElementById('reviewText');
        var newCount = document.getElementById('reviewCharCount');
        if (newText && newCount) {
            newText.addEventListener('input', function () {
                newCount.textContent = this.value.length;
            });
        }
    }

})();
