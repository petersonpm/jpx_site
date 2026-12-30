import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, ExternalLink } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section on scroll
      const sections = ['inicio', 'servicos', 'funcionalidades', 'planos', 'faq'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveLink(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trava a rolagem da página enquanto o menu do celular está aberto
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    setActiveLink(sectionId);
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => handleNavClick('inicio')}>
          <img src="/logo-jpx.png" alt="JPX Soluções Logo" style={{ height: '48px', objectFit: 'contain' }} />
        </div>

        {/* Desktop Links */}
        <ul className="navbar-links">
          <li>
            <a 
              href="#inicio" 
              className={`navbar-link ${activeLink === 'inicio' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('inicio'); }}
            >
              Início
            </a>
          </li>
          <li>
            <a 
              href="#servicos" 
              className={`navbar-link ${activeLink === 'servicos' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('servicos'); }}
            >
              Serviços
            </a>
          </li>
          <li>
            <a 
              href="#funcionalidades" 
              className={`navbar-link ${activeLink === 'funcionalidades' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('funcionalidades'); }}
            >
              Funcionalidades
            </a>
          </li>

          <li>
            <a 
              href="#planos" 
              className={`navbar-link ${activeLink === 'planos' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('planos'); }}
            >
              Planos
            </a>
          </li>
          <li>
            <a 
              href="#faq" 
              className={`navbar-link ${activeLink === 'faq' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('faq'); }}
            >
              Dúvidas
            </a>
          </li>
        </ul>

        {/* Desktop Actions */}
        <div className="navbar-actions">
          <button className="navbar-btn-login" onClick={() => window.open('https://app.jpxsolucoes.com.br/login.html', '_blank')}>
            Área do Cliente
          </button>
          <a 
            href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20plataforma%20JPX%20Soluções!" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary btn-sm"
            style={{ padding: '10px 20px', fontSize: '0.85rem' }}
          >
            Falar com Especialista
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="mobile-toggle-btn"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-links">
          <li>
            <a 
              href="#inicio" 
              className={`mobile-link ${activeLink === 'inicio' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('inicio'); }}
            >
              Início
            </a>
          </li>
          <li>
            <a 
              href="#servicos" 
              className={`mobile-link ${activeLink === 'servicos' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('servicos'); }}
            >
              Serviços
            </a>
          </li>
          <li>
            <a 
              href="#funcionalidades" 
              className={`mobile-link ${activeLink === 'funcionalidades' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('funcionalidades'); }}
            >
              Funcionalidades
            </a>
          </li>

          <li>
            <a 
              href="#planos" 
              className={`mobile-link ${activeLink === 'planos' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('planos'); }}
            >
              Planos
            </a>
          </li>
          <li>
            <a 
              href="#faq" 
              className={`mobile-link ${activeLink === 'faq' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick('faq'); }}
            >
              Perguntas Frequentes
            </a>
          </li>
        </ul>
        <div className="mobile-actions">
          <button 
            className="navbar-btn-login" 
            style={{ width: '100%', textAlign: 'center', marginBottom: '10px' }}
            onClick={() => {
              setMobileMenuOpen(false);
              window.open('https://app.jpxsolucoes.com.br/login.html', '_blank');
            }}
          >
            Área do Cliente
          </button>
          <a 
            href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20plataforma%20JPX%20Soluções!" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-primary"
            onClick={() => setMobileMenuOpen(false)}
            style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
          >
            Falar com Especialista
          </a>
        </div>
      </div>
    </nav>
  );
}
