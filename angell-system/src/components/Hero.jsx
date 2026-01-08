import React, { useState } from 'react';
import '../App.css';

const Hero = () => {
    // Estado para controlar se o menu de contatos está aberto ou fechado
    const [menuAberto, setMenuAberto] = useState(false);

    return (
        <section className="hero">
            {/* O Vídeo de fundo */}
            {/* <video autoPlay muted loop playsInline className="video-bg">
                <source src="/video-escola.mp4" type="video/mp4" />
                Seu navegador não suporta vídeos.
            </video> */}
            
            {/* O Logo que aparece no Hero */}
            <img src="/logo.jpeg" id="hero-logo" alt="Logo Angell" />

            <div className="hero-content">
                <h1 id="welcome-text">Angell International Community School</h1>
                <p>"Educar com amor, formar com valor"</p>
                
                {/* Botão com evento de clique do React */}
                <div className="cta-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <button 
                        className="cta-button" 
                        onClick={() => setMenuAberto(!menuAberto)}
                        style={{ border: 'none', cursor: 'pointer' }}
                    >
                        Solicitar Informações
                    </button>

                    {/* Menu Social - Só aparece se menuAberto for true */}
                    {menuAberto && (
                        <div className="options-menu show">
                            <p><small>Falar via:</small></p>
                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <a href="https://wa.me/258878971574" className="opt whatsapp">
                                    <i className="fab fa-whatsapp"></i> WhatsApp
                                </a>
                                <a href="tel:+258877157154" className="opt telefone">
                                    <i className="fas fa-phone-alt"></i> Telefone
                                </a>
                                <a href="mailto:angellinternationalcomunity@gmail.com" className="opt email">
                                    <i className="fas fa-envelope"></i> E-mail
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;