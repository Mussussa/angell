import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Navbar = () => {
    const [menuAtivo, setMenuAtivo] = useState(false);

    return (
        <nav className="navbar">
            <div className="logo-container">
                <img src="logo.jpeg" alt="Logo Angell" />
                <span className="school-name">ANGELL SCHOOL</span>
            </div>

            <div className={`nav-links ${menuAtivo ? 'active' : ''}`}>
                <a href="#sobre" onClick={() => setMenuAtivo(false)}>Sobre</a>
                <a href="#requisitos" onClick={() => setMenuAtivo(false)}>Inscrições</a>
                <a href="#contacto" onClick={() => setMenuAtivo(false)}>Contacto</a>
                {/* Link para o sistema administrativo */}
                {/* <Link title="Área Restrita" to="/admin" className="admin-lock">
                    <i className="fas fa-lock"></i>
                </Link>  */}
            </div>

            <div className="menu-toggle" onClick={() => setMenuAtivo(!menuAtivo)}>
                <div className="bar"></div>
                <div className="bar"></div>
                <div className="bar"></div>
            </div>
        </nav>
    );
};

export default Navbar;