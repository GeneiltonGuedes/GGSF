// Menu Mobile
document.getElementById('botao-menu-celular').addEventListener('click', function() {
    const menu = document.getElementById('menu-celular');
    menu.classList.toggle('hidden');
});

const links = document.querySelectorAll('#menu-celular a');
links.forEach(link => {
    link.addEventListener('click', function() {
        document.getElementById('menu-celular').classList.add('hidden');
    });
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Efeito de rolagem no cabeçalho
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('shadow-lg');
    } else {
        header.classList.remove('shadow-lg');
    }
});
