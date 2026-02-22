// document.addEventListener("DOMContentLoaded", () => {

//     const elements = document.querySelectorAll('.reveal');
//     console.log("reveal encontrados:", elements.length);

//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add('ativo');
//             }
//         });
//     }, {
//         threshold: 0.3
//     });

//     elements.forEach(el => observer.observe(el));

document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll('.reveal');
    console.log("reveal encontrados:", elements.length);

    // Detecta se é mobile/tablet
    const isMobile = window.innerWidth <= 1024;

    if (isMobile) {
        // MOBILE/TABLET - Mostra tudo imediatamente sem animação
        elements.forEach(el => {
            el.classList.add('ativo');
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        console.log("Mobile detectado - animações desativadas");
    } else {
        // DESKTOP - Usa Intersection Observer (muito mais rápido que scroll)
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('ativo');
                    // Para de observar após ativar (economiza recursos)
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15, // 15% visível
            rootMargin: '0px 0px -50px 0px' // Ativa um pouco antes
        });

        elements.forEach(el => observer.observe(el));
        console.log("Desktop detectado - animações ativadas");
    }
});