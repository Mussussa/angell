import React from 'react';
import '../App.css';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer id="contacto">
            <div className="footer-content">
                <div className="contact-info">
                    <h4>Contacte-nos</h4>
                    <p><i className="fas fa-phone"></i> +258 877157154</p>
                    <p><i className="fas fa-envelope"></i> <a href="mailto:angellinternationalcomunity@gmail.com" className="opt email">Email</a></p>
                </div>
                <div className="location-info">
                    <h4>Horário</h4>
                    <p>Segunda a Sexta: 07h00 - 16h30</p>
                </div>
            </div>
            <div className="dev-credit">
                <p>&copy; 2026 Angell International School.</p>
                <p>Desenvolvido por: <strong>Ismael Mussussa Chaibo</strong></p>
                <Link to="/admin" style={{ opacity: 0.3, fontSize: '10px', textDecoration: 'none', color: 'inherit' }}>
        🔐 Área Restrita
    </Link>
                 </div>
        </footer>
    );
};

export default Footer;