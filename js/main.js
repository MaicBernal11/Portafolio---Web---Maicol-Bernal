document.addEventListener("DOMContentLoaded", () => {
    const skillsSection = document.querySelector("#skills");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateSkills();
            }
        });
    }, { threshold: 0.4 });

    observer.observe(skillsSection);
});

function animateSkills() {
    document.querySelectorAll(".skill").forEach(skill => {
        const percent = skill.getAttribute("data-percent");
        const circle = skill.querySelector(".outer-circle");
        const text = skill.querySelector(".percentage");
        let current = 0;

        const interval = setInterval(() => {
            if (current >= percent) {
                clearInterval(interval);
            } else {
                current++;
                text.textContent = current + "%";
                circle.style.background = `conic-gradient(#2EB2D3 ${current * 3.6}deg, #eee 0deg)`;
            }
        }, 20);
    });
}




AOS.init();



$(function () {
    const $slider = $('.center');

    // CONFIG: ajusta estos valores si cambias el scale en CSS
    const hoverScale = 1.08;    // scale cuando haces hover (.slide-item:hover)
    const centerScale = 1.12;   // scale para el slide central (.slick-center)
    const borderPx = 2;         // borde en px que se añade en hover (si aplicas border)
    const extraBuffer = 8;      // espacio extra fijo por seguridad (px)

    // inicializa slick (si aún no lo inicializaste aquí)
    if (!$slider.hasClass('slick-initialized')) {
        $slider.slick({
            centerMode: true,
            centerPadding: '60px',
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: true,
            arrows: true,
            responsive: [
                { breakpoint: 992, settings: { slidesToShow: 2, centerPadding: '40px' } },
                { breakpoint: 600, settings: { slidesToShow: 1, centerPadding: '20px' } }
            ]
        });
    }

    // función que calcula y aplica padding vertical
    function adjustVerticalPadding() {
        const $first = $slider.find('.slide-item').first();
        if (!$first.length) return;

        // alto real de la tarjeta (incluye padding interno)
        const cardHeight = $first.outerHeight();

        // tomamos el mayor scale que pueda aplicarse (hover o centro)
        const maxScale = Math.max(hoverScale, centerScale);

        // calculamos alto escalado aproximado (considerando borde si lo añades)
        const scaledHeight = (cardHeight + borderPx) * maxScale;

        // cuánto espacio extra necesitamos (dividido arriba/abajo)
        const extra = Math.max(0, scaledHeight - cardHeight);
        const pad = Math.ceil(extra / 2) + extraBuffer;

        // aplicamos al elemento slick-list (horizontal overflow hidden, vertical visible)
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
            // fallback: aplica padding al contenedor .center
            $slider.css({ 'padding-top': pad + 'px', 'padding-bottom': pad + 'px', 'box-sizing': 'border-box' });
        }

        // asegurar que las slides estén centradas verticalmente
        $slider.find('.slick-track').css('align-items', 'center');
    }

    // Llamamos la función en eventos relevantes
    $slider.on('init reInit setPosition afterChange', adjustVerticalPadding);

    // Si ya está iniciado, forzamos ajuste ahora
    if ($slider.hasClass('slick-initialized')) {
        adjustVerticalPadding();
    }
});
