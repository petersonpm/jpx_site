import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  Lock, 
  Zap, 
  Check, 
  MessageSquare, 
  Instagram, 
  Mail, 
  Globe, 
  BarChart3, 
  Megaphone, 
  Sparkles, 
  Headphones, 
  User, 
  Users, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Send as Telegram } from 'lucide-react';

export default function PlansPage({ onBack }) {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="plans-page" style={{ paddingTop: '100px', backgroundColor: 'var(--color-bg-light)', minHeight: '100vh' }}>

      <section className="section" style={{ padding: '80px 20px 60px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <span className="section-tag">Condições Exclusivas</span>
            <h2 className="section-title">Preço fixo não combina com a sua logística. Sabe por quê?</h2>
            <p className="section-subtitle">
              Empresas dinâmicas exigem soluções sob medida, e não pacotes engessados. Redesenhamos nossa política comercial para que a tecnologia JPX se adapte 100% ao volume, equipe e fluxo operacional do seu negócio. O resultado? Planos altamente customizados, estabilidade garantida e valores extremamente agressivos, muito abaixo do mercado. Descubra o exclusivo.
            </p>
          </div>

          {/* COMBOS GRID (4 COLUMNS) */}
          <div className="pricing-grid-four" style={{ marginBottom: '40px' }}>
            {/* BASIC */}
            <div className="price-card" style={{ borderTop: '5px solid #00acc1' }}>
              <div className="price-header">
                <span className="badge" style={{ backgroundColor: '#ffeb3b', color: '#212605', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.65rem', display: 'inline-block', marginBottom: '10px' }}>OFERTA EXCLUSIVA</span>
                <h3 className="price-name" style={{ fontSize: '1.25rem', fontWeight: '800', margin: '5px 0' }}>BASIC</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '15px 0 5px' }}>
                  <Lock size={20} style={{ color: '#ccc' }} />
                  <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--color-dark)' }}>Sob Consulta</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: '#719d12', fontSize: '0.75rem', fontWeight: '700' }}>
                  <TrendingUp size={12} /> Custo-benefício
                </div>
              </div>

              {/* Channels row or box */}
              <div style={{ 
                backgroundColor: '#e8f5e9', 
                border: '1px solid #c8e6c9', 
                borderRadius: '6px', 
                padding: '6px', 
                textAlign: 'center', 
                fontSize: '0.75rem', 
                fontWeight: '600', 
                color: '#2e7d32',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                margin: '15px 0 10px'
              }}>
                <MessageSquare size={14} /> Apenas WhatsApp
              </div>

              {/* Modules sub-cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px', margin: '10px 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <BarChart3 size={14} style={{ color: '#2196f3', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>CRM</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Megaphone size={14} style={{ color: '#4caf50', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>Campanhas</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Sparkles size={14} style={{ color: '#9c27b0', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>JADI - IA</span>
                </div>
              </div>

              {/* Specs Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '15px 0 20px', flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <Headphones size={14} style={{ color: '#00acc1' }} />
                    <span>2 Atendentes</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <User size={14} style={{ color: '#00acc1' }} />
                    <span>1 Admin</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
              </div>

              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20desbloquear%20a%20oferta%20do%20plano%20Combo%20Basic!"
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn"
                style={{ 
                  width: '100%', 
                  backgroundColor: '#00acc1', 
                  color: '#ffffff', 
                  border: 'none', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '6px',
                  fontWeight: 'bold',
                  padding: '10px',
                  borderRadius: '6px',
                  fontSize: '0.85rem'
                }}
              >
                Desbloquear Oferta <Lock size={14} />
              </a>
            </div>

            {/* START */}
            <div className="price-card" style={{ borderTop: '5px solid #1e88e5' }}>
              <div className="price-header">
                <span className="badge" style={{ backgroundColor: '#ffeb3b', color: '#212605', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.65rem', display: 'inline-block', marginBottom: '10px' }}>OFERTA EXCLUSIVA</span>
                <h3 className="price-name" style={{ fontSize: '1.25rem', fontWeight: '800', margin: '5px 0' }}>START</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '15px 0 5px' }}>
                  <Lock size={20} style={{ color: '#ccc' }} />
                  <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--color-dark)' }}>Sob Consulta</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: '#719d12', fontSize: '0.75rem', fontWeight: '700' }}>
                  <TrendingUp size={12} /> Custo-benefício
                </div>
              </div>

              {/* Channels row */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: '#666', margin: '15px 0 10px' }}>
                <MessageSquare size={14} style={{ color: '#25d366' }} title="WhatsApp" />
                <Instagram size={14} style={{ color: '#e1306c' }} title="Instagram" />
                <MessageSquare size={14} style={{ color: '#3498db' }} title="Messenger" />
                <Telegram size={14} style={{ color: '#0088cc' }} title="Telegram" />
                <Mail size={14} style={{ color: '#d44638' }} title="E-mail" />
                <Globe size={14} style={{ color: '#2ecc71' }} title="Web" />
              </div>

              {/* Modules sub-cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px', margin: '10px 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <BarChart3 size={14} style={{ color: '#2196f3', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>CRM</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Megaphone size={14} style={{ color: '#4caf50', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>Campanhas</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Sparkles size={14} style={{ color: '#9c27b0', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>JADI - IA</span>
                </div>
              </div>

              {/* Specs Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '15px 0 20px', flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <Headphones size={14} style={{ color: '#1e88e5' }} />
                    <span>5 Atendentes</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <Users size={14} style={{ color: '#1e88e5' }} />
                    <span>2 Supervisores</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <User size={14} style={{ color: '#1e88e5' }} />
                    <span>1 Admin</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
              </div>

              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20desbloquear%20a%20oferta%20do%20plano%20Combo%20Start!"
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn"
                style={{ 
                  width: '100%', 
                  backgroundColor: '#1e88e5', 
                  color: '#ffffff', 
                  border: 'none', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '6px',
                  fontWeight: 'bold',
                  padding: '10px',
                  borderRadius: '6px',
                  fontSize: '0.85rem'
                }}
              >
                Desbloquear Oferta <Lock size={14} />
              </a>
            </div>

            {/* PRO */}
            <div className="price-card popular" style={{ borderTop: '5px solid #3f51b5' }}>
              <span className="popular-badge" style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-dark)', whiteSpace: 'nowrap' }}>Mais Vantajoso</span>
              <div className="price-header">
                <span className="badge" style={{ backgroundColor: '#ffeb3b', color: '#212605', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.65rem', display: 'inline-block', marginBottom: '10px' }}>OFERTA EXCLUSIVA</span>
                <h3 className="price-name" style={{ fontSize: '1.25rem', fontWeight: '800', margin: '5px 0' }}>PRO</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '15px 0 5px' }}>
                  <Lock size={20} style={{ color: '#ccc' }} />
                  <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--color-dark)' }}>Sob Consulta</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: '#719d12', fontSize: '0.75rem', fontWeight: '700' }}>
                  <TrendingUp size={12} /> Custo-benefício
                </div>
              </div>

              {/* Channels row */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: '#666', margin: '15px 0 10px' }}>
                <MessageSquare size={14} style={{ color: '#25d366' }} title="WhatsApp" />
                <Instagram size={14} style={{ color: '#e1306c' }} title="Instagram" />
                <MessageSquare size={14} style={{ color: '#3498db' }} title="Messenger" />
                <Telegram size={14} style={{ color: '#0088cc' }} title="Telegram" />
                <Mail size={14} style={{ color: '#d44638' }} title="E-mail" />
                <Globe size={14} style={{ color: '#2ecc71' }} title="Web" />
              </div>

              {/* Modules sub-cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px', margin: '10px 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <BarChart3 size={14} style={{ color: '#2196f3', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>CRM</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Megaphone size={14} style={{ color: '#4caf50', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>Campanhas</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Sparkles size={14} style={{ color: '#9c27b0', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>JADI - IA</span>
                </div>
              </div>

              {/* Specs Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '15px 0 20px', flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <Headphones size={14} style={{ color: '#3f51b5' }} />
                    <span>15 Atendentes</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <Users size={14} style={{ color: '#3f51b5' }} />
                    <span>3 Supervisores</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <User size={14} style={{ color: '#3f51b5' }} />
                    <span>1 Admin</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
              </div>

              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20desbloquear%20a%20oferta%20do%20plano%20Combo%20Pro!"
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn"
                style={{ 
                  width: '100%', 
                  backgroundColor: '#3f51b5', 
                  color: '#ffffff', 
                  border: 'none', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '6px',
                  fontWeight: 'bold',
                  padding: '10px',
                  borderRadius: '6px',
                  fontSize: '0.85rem'
                }}
              >
                Desbloquear Oferta <Lock size={14} />
              </a>
            </div>

            {/* MASTER */}
            <div className="price-card" style={{ borderTop: '5px solid #7e57c2' }}>
              <div className="price-header">
                <span className="badge" style={{ backgroundColor: '#ffeb3b', color: '#212605', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.65rem', display: 'inline-block', marginBottom: '10px' }}>OFERTA EXCLUSIVA</span>
                <h3 className="price-name" style={{ fontSize: '1.25rem', fontWeight: '800', margin: '5px 0' }}>MASTER</h3>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '15px 0 5px' }}>
                  <Lock size={20} style={{ color: '#ccc' }} />
                  <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--color-dark)' }}>Sob Consulta</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', color: '#719d12', fontSize: '0.75rem', fontWeight: '700' }}>
                  <TrendingUp size={12} /> Custo-benefício
                </div>
              </div>

              {/* Channels row */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', color: '#666', margin: '15px 0 10px' }}>
                <MessageSquare size={14} style={{ color: '#25d366' }} title="WhatsApp" />
                <Instagram size={14} style={{ color: '#e1306c' }} title="Instagram" />
                <MessageSquare size={14} style={{ color: '#3498db' }} title="Messenger" />
                <Telegram size={14} style={{ color: '#0088cc' }} title="Telegram" />
                <Mail size={14} style={{ color: '#d44638' }} title="E-mail" />
                <Globe size={14} style={{ color: '#2ecc71' }} title="Web" />
              </div>

              {/* Modules sub-cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5px', margin: '10px 0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <BarChart3 size={14} style={{ color: '#2196f3', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>CRM</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Megaphone size={14} style={{ color: '#4caf50', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>Campanhas</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '6px 2px', backgroundColor: '#fcfcfc' }}>
                  <Sparkles size={14} style={{ color: '#9c27b0', marginBottom: '2px' }} />
                  <span style={{ fontSize: '0.6rem', fontWeight: 'bold', color: '#555' }}>JADI - IA</span>
                </div>
              </div>

              {/* Specs Rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '15px 0 20px', flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <Headphones size={14} style={{ color: '#7e57c2' }} />
                    <span>30 Atendentes</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <Users size={14} style={{ color: '#7e57c2' }} />
                    <span>5 Supervisores</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #e9e9e9', borderRadius: '6px', padding: '6px 10px', backgroundColor: '#ffffff' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#444' }}>
                    <User size={14} style={{ color: '#7e57c2' }} />
                    <span>1 Admin</span>
                  </div>
                  <Check size={12} style={{ color: '#4caf50' }} />
                </div>
              </div>

              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20desbloquear%20a%20oferta%20do%20plano%20Combo%20Master!"
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn"
                style={{ 
                  width: '100%', 
                  backgroundColor: '#7e57c2', 
                  color: '#ffffff', 
                  border: 'none', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '6px',
                  fontWeight: 'bold',
                  padding: '10px',
                  borderRadius: '6px',
                  fontSize: '0.85rem'
                }}
              >
                Desbloquear Oferta <Lock size={14} />
              </a>
            </div>
          </div>

          {/* Custom Quote Request Banner */}
          <div className="glass-card" style={{ 
            maxWidth: '800px', 
            margin: '40px auto 0', 
            textAlign: 'center', 
            padding: '50px 40px',
            border: '1px solid rgba(158, 217, 30, 0.25)',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: '800', marginBottom: '15px' }}>
              Solicite uma Proposta Sob Medida
            </h3>
            <p style={{ color: 'var(--color-dark-muted)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '30px', maxWidth: '650px', marginLeft: 'auto', marginRight: 'auto' }}>
              Nossos consultores desenharão a melhor estratégia de canais, atendentes e automações com IA para a realidade operacional da sua empresa, garantindo o melhor custo-benefício.
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20solicitar%20uma%20proposta%20de%20planos%20sob%20medida%20para%20minha%20empresa!"
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
              >
                Falar com Consultor <ArrowRight size={18} />
              </a>
              <a 
                href="https://app.jpxsolucoes.com.br/login.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary"
              >
                Área do Cliente
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
