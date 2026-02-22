document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.menu');
    if (!menu) return;

    let ticking = false;
    let lastScrollY = window.scrollY;

    function atualizarMenu() {
        const scrollY = window.scrollY;

        // Só atualiza se mudou mais de 10px (otimização)
        if (Math.abs(scrollY - lastScrollY) > 10) {
            if (scrollY > 0) {
                menu.classList.add('fixo');
            } else {
                menu.classList.remove('fixo');
            }

            lastScrollY = scrollY;
        }

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(atualizarMenu);
            ticking = true;
        }
    }, { passive: true }); // passive: true = não bloqueia scroll!
});

// ===================================
// NAVEGAÇÃO - SEM DELAY EM MOBILE
// ===================================
document.addEventListener('click', (event) => {
    const link = event.target.closest('a');

    if (!link) return;

    const destino = link.getAttribute('href');

    // Ignora casos especiais
    if (!destino ||
        destino.startsWith('#') ||
        destino.startsWith('mailto:') ||
        destino.startsWith('tel:') ||
        link.hostname !== window.location.hostname ||
        link.target === '_blank') {
        return;
    }

    // Só anima em desktop (mobile navega instantâneo)
    // if (window.innerWidth > 1024) {
    //     event.preventDefault();
    //     document.body.classList.add('saindo');

    //     setTimeout(() => {
    //         window.location.href = destino;
    //     }, 200); // Delay pequeno apenas em desktop
    // }
    // Mobile navega sem delay
});