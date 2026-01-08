import React, { useState } from 'react';
import '../App.css';

const Hero = () => {
    const [menuAberto, setMenuAberto] = useState(false);

    // Função para fechar o menu
    const fecharMenu = () => setMenuAberto(false);

    return (
        <section className="hero">
            {/* OVERLAY: Camada invisível que fecha o menu ao clicar fora */}
            {menuAberto && (
                <div 
                    className="menu-overlay-fix" 
                    onClick={fecharMenu}
                ></div>
            )}

            <img src="/logo.jpeg" id="hero-logo" alt="Logo Angell" />

            <div className="hero-content">
                <h1 id="welcome-text">Angell International Community School</h1>
                <p>"Educar com amor, formar com valor"</p>
                
                <div className="cta-wrapper">
                    <button 
                        className={`cta-button ${menuAberto ? 'active' : ''}`}
                        onClick={() => setMenuAberto(!menuAberto)}
                    >
                        {menuAberto ? 'Fechar Opções' : 'Solicitar Informações'}
                    </button>

                    {menuAberto && (
                        <div className="options-menu">
                            <p><small>Falar via:</small></p>
                            <div className="options-grid">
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