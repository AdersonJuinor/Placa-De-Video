import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        {/* Botão Hambúrguer */}
        <div className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={closeMenu}>Início</Link></li>
          <li><Link to="/Timeline" onClick={closeMenu}>Linha do Tempo</Link></li>
          <li><Link to="/HowItWorks" onClick={closeMenu}>Funcionamento</Link></li>
          <li><Link to="/Components" onClick={closeMenu}>Componentes</Link></li>
          <li><Link to="/Types" onClick={closeMenu}>Categorias</Link></li>
          <li><Link to="/Markets" onClick={closeMenu}>Mercado</Link></li>
          <li><Link to="/Application" onClick={closeMenu}>Aplicações</Link></li>
          <li><Link to="/Guide" onClick={closeMenu}>Guia de Escolha</Link></li>
          <li><Link to="/Models" onClick={closeMenu}>Modelos</Link></li>
          <li><Link to="/Pricing" onClick={closeMenu}>Preços</Link></li>
          <li><Link to="/Maintenance" onClick={closeMenu}>Manutenção</Link></li>
        </ul>
      </div>
    </nav>
  );
}