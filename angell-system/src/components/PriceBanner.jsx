import React from 'react';
import '../App.css';
const PriceBanner = () => {
    return (
        <div className="price-banner">
            <div className="price-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>Chimoio, Bairro Piloto</span>
                
            </div>
            <div className="price-item">
                <i className="fas fa-edit"></i>
                <span>Taxa de Inscrição : 700 MZN <br />
                <small>07:00-11:30 | 12:00-16:30</small></span>
                
            </div>
            <div className="price-item highlight">
                <i className="fas fa-clock"></i>
                <span>Integral: 1800 MZN (Com Lanche / Todo Dia)</span>
            </div>
        </div>
    );
};

export default PriceBanner;