document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-hamburger');
    const navTopo = document.getElementById('nav-topo');
    const barras = document.querySelectorAll('#menu-hamburger div');

    // 1. Lógica do Menu Hamburger
    menuBtn.addEventListener('click', () => {
        // Alterna a classe que mostra o menu no CSS
        navTopo.classList.toggle('menu-aberto');

        // Animação das barras (X ao abrir)
        barras[0].classList.toggle('rotate-down'); // Você pode adicionar essas classes no CSS se quiser
        barras[1].classList.toggle('fade-out');
        barras[2].classList.toggle('rotate-up');
        
        // Acessibilidade: atualiza o estado do botão
        const estaAberto = navTopo.classList.contains('menu-aberto');
        menuBtn.setAttribute('aria-expanded', estaAberto);
    });

    // 2. Fechar menu ao clicar em qualquer link (Mobile)
    const links = document.querySelectorAll('#nav-topo a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navTopo.classList.remove('menu-aberto');
        });
    });

    // 3. Efeito Visual na Tabela (Feedback de Clique)
    const timesTabela = document.querySelectorAll('.tabela-fake .time');
    timesTabela.forEach(time => {
        time.addEventListener('click', function() {
            this.style.backgroundColor = '#e8f5e9';
            setTimeout(() => {
                this.style.backgroundColor = 'transparent';
                console.log("Navegando para estatísticas de: " + this.innerText);
            }, 200);
        });
    });

    // 4. Efeito de Scroll no Header (opcional)
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header-esportivo');
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
        } else {
            header.style.padding = '15px 0';
            header.style.boxShadow = 'none';
        }
    });
});