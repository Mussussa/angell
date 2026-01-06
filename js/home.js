// home.js - Versão Corrigida e Integrada

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. SAUDAÇÃO DINÂMICA ---
    const welcomeText = document.getElementById('welcome-text');
    const hora = new Date().getHours();
    let saudacao = "";

    if (hora < 12) saudacao = "Bom dia!";
    else if (hora < 18) saudacao = "Boa tarde!";
    else saudacao = "Boa noite!";

    console.log(`${saudacao} Bem-vindo à Angell School.`);


    // --- 2. ANIMAÇÃO AO ROLAR (SCROLL REVEAL) ---
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });


    // --- 3. TRANSIÇÃO VÍDEO -> LOGO ---
    const video = document.getElementById('bg-video');
    const logoHero = document.getElementById('hero-logo');

    if (video && logoHero) {
        video.onended = function() {
            video.style.transition = "opacity 1s";
            video.style.opacity = "0";
            
            setTimeout(() => {
                video.style.display = "none";
                logoHero.style.display = "block";
                setTimeout(() => {
                    logoHero.style.opacity = "1";
                    logoHero.style.transition = "opacity 1s";
                }, 50);
            }, 1000);
        };
    }


    // --- 4. LÓGICA DO MENU HAMBÚRGUER ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Animação visual das barras (opcional)
            menuToggle.classList.toggle('is-active');
        });
    }

    // Fechar menu ao clicar num link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    console.log("Website Angell School pronto para apresentação!");


    //eveito no boato solicitar

    // Criamos uma variável que aponta para o botão
const botao = document.getElementById('btn-solicitar');

// Criamos uma variável que aponta para a lista de opções
const menu = document.getElementById('menu-opcoes');

// 1. OUVIR: Ficamos à espera do clique no botão
botao.addEventListener('click', function() {

    // 2. AGIR: Vamos mexer na "lista de classes" do menu
    // O 'toggle' funciona como um interruptor: se está ligado, desliga. Se está desligado, liga.
    menu.classList.toggle('show');

});
});