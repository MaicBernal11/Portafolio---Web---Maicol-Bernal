// ==================== SKILLS CAROUSEL ====================
document.addEventListener("DOMContentLoaded", () => {
    const skillsSection = document.querySelector("#skills");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // La animación se maneja dentro de la clase SkillsCarousel
            }
        });
    }, { threshold: 0.4 });

    if (skillsSection) {
        observer.observe(skillsSection);
    }
});

class SkillsCarousel {
    constructor() {
        this.track = document.getElementById('skillsTrack');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.dotsContainer = document.getElementById('carouselDots');
        this.skills = document.querySelectorAll('.skill');
        this.currentIndex = 0;
        this.itemsPerView = this.getItemsPerView();
        this.totalSlides = Math.ceil(this.skills.length / this.itemsPerView);

        this.init();
    }

    getItemsPerView() {
        const width = window.innerWidth;
        if (width > 1024) return 4;
        if (width > 768) return 3;
        return 2;
    }

    init() {
        this.createDots();
        this.updateCarousel();
        this.animateSkills();
        this.addEventListeners();
    }

    createDots() {
        this.dotsContainer.innerHTML = '';
        for (let i = 0; i < this.totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => this.goToSlide(i));
            this.dotsContainer.appendChild(dot);
        }
    }

    updateCarousel() {
        const slideWidth = 100 / this.itemsPerView;
        const offset = -this.currentIndex * 100;
        this.track.style.transform = `translateX(${offset}%)`;

        // Actualizar dots
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    }

    next() {
        this.currentIndex++;
        if (this.currentIndex >= this.totalSlides) {
            this.currentIndex = 0;
        }
        this.updateCarousel();
    }

    prev() {
        this.currentIndex--;
        if (this.currentIndex < 0) {
            this.currentIndex = this.totalSlides - 1;
        }
        this.updateCarousel();
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
    }

    animateSkills() {
        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCircle(entry.target);
                }
            });
        }, observerOptions);

        this.skills.forEach(skill => observer.observe(skill));
    }

    animateCircle(skillElement) {
        const percent = parseInt(skillElement.getAttribute('data-percent'));
        const outerCircle = skillElement.querySelector('.outer-circle');
        const percentageText = skillElement.querySelector('.percentage');

        let currentPercent = 0;
        const duration = 1500;
        const steps = 60;
        const increment = percent / steps;
        const intervalTime = duration / steps;

        const animation = setInterval(() => {
            currentPercent += increment;

            if (currentPercent >= percent) {
                currentPercent = percent;
                clearInterval(animation);
            }

            const degrees = (currentPercent / 100) * 360;

            outerCircle.style.background = `conic-gradient(
                #2EB2D3 ${degrees}deg,
                #eee ${degrees}deg
            )`;

            percentageText.textContent = Math.round(currentPercent) + '%';
        }, intervalTime);
    }

    handleResize() {
        const newItemsPerView = this.getItemsPerView();
        if (newItemsPerView !== this.itemsPerView) {
            this.itemsPerView = newItemsPerView;
            this.totalSlides = Math.ceil(this.skills.length / this.itemsPerView);
            this.currentIndex = Math.min(this.currentIndex, this.totalSlides - 1);
            this.createDots();
            this.updateCarousel();
        }
    }

    addEventListeners() {
        this.nextBtn.addEventListener('click', () => this.next());
        this.prevBtn.addEventListener('click', () => this.prev());

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => this.handleResize(), 250);
        });

        // Soporte táctil
        let touchStartX = 0;
        let touchEndX = 0;

        this.track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        this.track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });

        const handleSwipe = () => {
            if (touchEndX < touchStartX - 50) this.next();
            if (touchEndX > touchStartX + 50) this.prev();
        };

        this.handleSwipe = handleSwipe;
    }
}

// Inicializar el carrusel de skills
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('skillsTrack')) {
        new SkillsCarousel();
    }
});

// ==================== AOS INIT ====================
if (typeof AOS !== 'undefined') {
    AOS.init();
}

// ==================== SLICK CAROUSEL PROYECTOS ====================

$(document).ready(function () {
    const $slider = $('.center');

    if (!$slider.length) return;

    // CONFIG DE SLICK
    const slickConfig = {
        centerMode: true,
        centerPadding: '60px',
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        arrows: true,
        dots: false,
        // autoplay: true,
        // autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    centerPadding: '40px'
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    centerPadding: '30px'
                }
            }
        ]
    };

    // AJUSTE DE PADDING VERTICAL
    const hoverScale = 1.08;
    const centerScale = 1.12;
    const borderPx = 2;
    const extraBuffer = 8;

    function adjustVerticalPadding() {
        const $first = $slider.find('.slide-item').first();
        if (!$first.length) return;

        const cardHeight = $first.outerHeight();
        const maxScale = Math.max(hoverScale, centerScale);
        const scaledHeight = (cardHeight + borderPx) * maxScale;
        const extra = Math.max(0, scaledHeight - cardHeight);
        const pad = Math.ceil(extra / 2) + extraBuffer;

        const $slickList = $slider.find('.slick-list');
        if ($slickList.length) {
            $slickList.css({
                'overflow-x': 'hidden',
                'overflow-y': 'visible',
                'padding-top': pad + 'px',
                'padding-bottom': pad + 'px',
                'box-sizing': 'border-box'
            });
        } else {
            $slider.css({
                'padding-top': pad + 'px',
                'padding-bottom': pad + 'px',
                'box-sizing': 'border-box'
            });
        }

        $slider.find('.slick-track').css('align-items', 'center');
    }

    // INICIALIZAR SLICK UNA SOLA VEZ
    if (!$slider.hasClass('slick-initialized')) {
        $slider.slick(slickConfig);
        $slider.on('init reInit setPosition afterChange', adjustVerticalPadding);
        adjustVerticalPadding();
    }

    // ==================== SISTEMA DE FILTROS CON TRANSICIÓN SUAVE ====================
    $('.filter-btn').on('click', function (e) {
        e.preventDefault();

        const filterValue = $(this).data('filter');
        console.log('Filtro seleccionado:', filterValue);

        // Actualizar botón activo
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        // Mostrar/ocultar etiqueta de categoría según el filtro
        if (filterValue === 'all') {
            $('.project-category').show(); // Mostrar categorías en "Todos"
        } else {
            $('.project-category').hide(); // Ocultar cuando hay filtro específico
        }

        // 1. FADE OUT del carrusel actual
        $slider.css({
            'opacity': '0',
            'transition': 'opacity 0.3s ease'
        });

        // 2. Esperar a que termine el fade out
        setTimeout(function () {
            // Destruir slick si está inicializado
            if ($slider.hasClass('slick-initialized')) {
                $slider.slick('unslick');
            }

            // Remover clones previos
            $('.slide-item.cloned-item').remove();

            // Filtrar elementos
            if (filterValue === 'all') {
                $('.slide-item').removeClass('hidden').show();
            } else {
                $('.slide-item').each(function () {
                    const category = $(this).data('category');
                    if (category === filterValue) {
                        $(this).removeClass('hidden').show();
                    } else {
                        $(this).addClass('hidden').hide();
                    }
                });
            }

            // 3. Reinicializar slick
            const $visibleItems = $('.slide-item:not(.hidden)');
            const visibleCount = $visibleItems.length;

            if (visibleCount > 0) {
                // Si hay menos de 6 items, duplicarlos
                if (visibleCount < 6) {
                    const timesToClone = Math.ceil(6 / visibleCount);

                    for (let i = 0; i < timesToClone; i++) {
                        $visibleItems.each(function () {
                            const $clone = $(this).clone();
                            $clone.addClass('cloned-item');
                            $slider.append($clone);
                        });
                    }
                }

                // Reinicializar slick
                $slider.slick(slickConfig);
                adjustVerticalPadding();

                // 4. FADE IN del nuevo carrusel
                setTimeout(function () {
                    $slider.css('opacity', '1');
                }, 50);
            }
        }, 300); // Tiempo del fade out
    });
});

// ==================== SMOOTH SCROLL ====================
$(document).ready(function () {
    $("a[href^='#']").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;

            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function () {
                window.location.hash = hash;
            });
        }
    });
});