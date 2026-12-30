import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ChatbotSimulator from './components/ChatbotSimulator';
import CRMPreview from './components/CRMPreview';
import IntegrationsGrid from './components/IntegrationsGrid';
import FaqSection from './components/FaqSection';
import ServiceApiOficial from './components/ServiceApiOficial';
import PlansPage from './components/PlansPage';
import { 
  MessageSquare, 
  Instagram, 
  Globe, 
  Users, 
  CheckCircle, 
  ArrowRight, 
  Phone, 
  MapPin, 
  FileText, 
  BarChart3, 
  Sparkles, 
  UserCheck,
  Check,
  Zap,
  ShieldAlert,
  ShieldCheck,
  Lock,
  Compass,
  LayoutGrid,
  Send as Telegram,
  Mail,
  Sliders,
  Sparkle,
  Megaphone,
  Code2,
  TrendingUp,
  Headphones,
  User
} from 'lucide-react';
import './App.css';
import './components/PlansSection.css';
import './mobile.css';

export default function App() {
  const currentYear = new Date().getFullYear();
  const [plansCategory, setPlansCategory] = useState('combos'); // 'combos' or 'essenciais'
  const [currentView, setCurrentView] = useState('home'); // 'home', 'api-oficial', 'planos'

  return (
    <div>
      {/* Navigation */}
      <Navbar onNavigate={(sectionId) => {
        if (sectionId === 'planos') {
          setCurrentView('planos');
          window.scrollTo(0, 0);
          return;
        }
        if (currentView !== 'home') {
          setCurrentView('home');
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        } else {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }} />

      {currentView === 'api-oficial' ? (
        <ServiceApiOficial onBack={() => setCurrentView('home')} />
      ) : currentView === 'planos' ? (
        <PlansPage onBack={() => setCurrentView('home')} />
      ) : (
        <>
          {/* Hero Section */}
          <header id="inicio" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div>
                <span className="section-tag">
                  Plataforma Omnichannel & Chatbot 24h
                </span>
              </div>
              <h1 className="hero-title">
                Receba seus <span className="lime">clientes</span> em uma <span className="lime">única tela!</span>
              </h1>
              <p className="hero-desc">
                Converse no Whatsapp, Instagram, Site, Telegram, Facebook Messenger, E-mail e Google Business. 
                Tenha uma nova experiência de atendimento integrado com a plataforma <strong>JPX Soluções</strong>.
              </p>
              <div className="hero-actions">
                <a 
                  href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20a%20plataforma%20JPX%20Soluções!" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary"
                >
                  FALE COM UM ATENDENTE <ArrowRight size={18} />
                </a>
                <a href="#funcionalidades" className="btn btn-secondary">
                  CONHECER RECURSOS
                </a>
              </div>

              {/* Channel Icons list */}
              <div style={{ marginTop: '20px' }}>
                <span style={{ color: '#666', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '10px' }}>
                  Canais Suportados
                </span>
                <div className="hero-channels" style={{ display: 'flex', gap: '15px', color: '#b2b896' }}>
                  <div title="WhatsApp" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <MessageSquare size={18} style={{ color: '#25d366' }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-dark-muted)' }}>WhatsApp</span>
                  </div>
                  <div title="Instagram" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Instagram size={18} style={{ color: '#e1306c' }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-dark-muted)' }}>Instagram</span>
                  </div>
                  <div title="Web Chat" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Globe size={18} style={{ color: '#3498db' }} />
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-dark-muted)' }}>Site</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Waving 3D Robot Mascot (Moving) */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <img 
                src="/mascote-jpx.png" 
                alt="Mascote 3D JPX" 
                className="robot-moving"
                style={{
                  maxHeight: '580px',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 20px 30px rgba(33, 38, 5, 0.15))'
                }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Banner Section (The 3 cards from old site's lower banner) */}
      <section className="features-banner">
        <div className="container">
          <div className="banner-grid">
            <div className="banner-item primary">
              <div className="banner-icon">
                <UserCheck size={24} />
              </div>
              <h3 className="banner-title">Cadastro Inteligente</h3>
              <p className="banner-desc">
                Cadastro automático e totalmente personalizado! Qualquer lead que entra em contato com a sua empresa, 
                independente do canal de origem, será salvo automaticamente pela plataforma JPX Soluções.
              </p>
            </div>
            
            <div className="banner-item secondary">
              <div className="banner-icon">
                <FileText size={24} style={{ color: 'var(--color-primary-dark)' }} />
              </div>
              <h3 className="banner-title">Protocolos Automáticos</h3>
              <p className="banner-desc">
                Geração automática de protocolo de atendimento. Tenha muito mais controle, segurança e 
                rastreabilidade da sua comunicação com o cliente do início ao fim do processo.
              </p>
            </div>

            <div className="banner-item tertiary">
              <div className="banner-icon">
                <BarChart3 size={24} style={{ color: 'var(--color-primary-dark)' }} />
              </div>
              <h3 className="banner-title">Tela de Atendimento</h3>
              <p className="banner-desc">
                Visão de atendimento diferenciada, com relatórios gerenciais, divisão dos clientes por status (Kanban), 
                tags/etiquetas personalizadas, mensagens rápidas e banco de arquivos centralizado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div>
              <div className="stat-number">20+</div>
              <div className="stat-label">Atendentes Simultâneos</div>
            </div>
            <div>
              <div className="stat-number">24h</div>
              <div className="stat-label">Robô Online / Chatbot</div>
            </div>
            <div>
              <div className="stat-number">100%</div>
              <div className="stat-label">Sem Multa / Sem Fidelidade</div>
            </div>
            <div>
              <div className="stat-number">+100k</div>
              <div className="stat-label">Mensagens Enviadas</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section id="servicos" className="section" style={{ backgroundColor: 'var(--color-bg-light-muted)', borderBottom: '1px solid rgba(33, 38, 5, 0.05)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Nossos Serviços</span>
            <h2 className="section-title">Soluções Completas de Comunicação</h2>
            <p className="section-subtitle">
              Sistemas inteligentes integrados para profissionalizar seu atendimento e alavancar vendas.
            </p>
          </div>

          <div className="services-grid-wrapper">
            {/* Service 1 - API Oficial */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(33, 150, 243, 0.1)', color: '#2196f3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldCheck size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>API Oficial Meta®</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Conexão oficial Cloud API, estabilidade máxima sem risco de banimentos do seu número.</p>
              </div>
              <button onClick={() => { setCurrentView('api-oficial'); window.scrollTo(0, 0); }} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Saiba Mais
              </button>
            </div>

            {/* Service 2 - Chatbot QRCODE Web */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(76, 175, 80, 0.1)', color: '#4caf50', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MessageSquare size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>Chatbot QRCode Web</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Conecte seu WhatsApp via QRCode de forma rápida para simulações e atendimentos em minutos.</p>
              </div>
              <button onClick={() => alert('JPX Soluções: Página do serviço Chatbot QRCode em desenvolvimento.')} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Ver Detalhes
              </button>
            </div>

            {/* Service 3 - Chatbot Instagram */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(233, 30, 99, 0.1)', color: '#e91e63', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Instagram size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>Chatbot Instagram</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Integração direta com o Instagram Direct, respondendo mensagens e automatizando campanhas.</p>
              </div>
              <button onClick={() => alert('JPX Soluções: Página do serviço Chatbot Instagram em desenvolvimento.')} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Ver Detalhes
              </button>
            </div>

            {/* Service 4 - Chatbot Telegram */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(0, 136, 204, 0.1)', color: '#0088cc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Telegram size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>Chatbot Telegram</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Automatize o atendimento de robôs no Telegram e envie mídias e arquivos para canais.</p>
              </div>
              <button onClick={() => alert('JPX Soluções: Página do serviço Chatbot Telegram em desenvolvimento.')} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Ver Detalhes
              </button>
            </div>

            {/* Service 5 - Módulo IA JADI */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(158, 217, 30, 0.1)', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>Módulo IA - JADI</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Inteligência Artificial Generativa integrada para respostas humanas 24h a partir de seus PDFs.</p>
              </div>
              <button onClick={() => alert('JPX Soluções: Página do serviço Módulo IA em desenvolvimento.')} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Ver Detalhes
              </button>
            </div>

            {/* Service 6 - Módulo CRM */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(255, 152, 0, 0.1)', color: '#ff9800', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LayoutGrid size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>Módulo CRM Kanban</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Organize leads comerciais e funis de vendas de maneira visual arrastando cards.</p>
              </div>
              <button onClick={() => alert('JPX Soluções: Página do serviço Módulo CRM em desenvolvimento.')} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Ver Detalhes
              </button>
            </div>

            {/* Service 7 - Módulo Campanhas */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(33, 150, 243, 0.1)', color: '#03a9f4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Megaphone size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>Módulo Campanhas</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Disparos em massa inteligentes, agendamento de novidades e controle de respostas.</p>
              </div>
              <button onClick={() => alert('JPX Soluções: Página do serviço Módulo Campanhas em desenvolvimento.')} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Ver Detalhes
              </button>
            </div>

            {/* Service 8 - API de Integrações */}
            <div className="price-card" style={{ padding: '25px', display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'space-between', border: '1px solid rgba(33, 38, 5, 0.06)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ width: '45px', height: '45px', borderRadius: '8px', backgroundColor: 'rgba(156, 39, 176, 0.1)', color: '#9c27b0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Code2 size={24} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', fontWeight: '800', margin: '0' }}>API de Integrações</h3>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: '1.4', margin: '0' }}>Conecte ERPs, sistemas de cobrança (Asaas, Cobre Fácil) e CRM externos sem dificuldades.</p>
              </div>
              <button onClick={() => alert('JPX Soluções: Página do serviço API de Integrações em desenvolvimento.')} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start', marginTop: '10px' }}>
                Ver Detalhes
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features Grid - Redesigned as clean B2B dashboard overview */}
      <section id="funcionalidades" className="section">
        <div className="glow-blob" style={{ top: '10%', left: '5%' }}></div>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <h2 className="section-title">
              Tudo o que você precisa.<br />
              <span className="lime">Em um único sistema.</span>
            </h2>
          </div>

          {/* Top Row: Omnichannel Dark Card & JADI IA White Card */}
          <div className="system-grid-top">
            {/* Dark Omnichannel Card */}
            <div className="dark-feature-card">
              <div className="dark-feature-info">
                <span className="section-tag" style={{ backgroundColor: 'rgba(158, 217, 30, 0.15)', color: 'var(--color-primary)', border: 'none', marginBottom: '15px' }}>
                  OMNICHANNEL
                </span>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: '800', marginBottom: '12px', color: '#ffffff' }}>
                  Múltiplos Atendentes
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#ffffff', opacity: 0.9, lineHeight: '1.5' }}>
                  Um único painel para toda a sua equipe. Chega de celulares espalhados e conversas perdidas.
                </p>
              </div>

              <div className="dark-feature-visual">
                {/* Agent 1 Badge */}
                <div className="agent-badge" style={{ transform: 'translateX(-20px)' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#719d12',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '0.85rem'
                  }}>M</div>
                  <div>
                    <div className="agent-badge-name">Maryanna - Suporte</div>
                    <div className="agent-badge-msg">Problema Resolvido! ✅</div>
                  </div>
                </div>

                {/* Agent 2 Badge */}
                <div className="agent-badge agent-badge-vendas" style={{ transform: 'translateX(-40px)' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#007bb6',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '0.85rem'
                  }}>J</div>
                  <div>
                    <div className="agent-badge-name">João Paulo - Vendas</div>
                    <div className="agent-badge-msg">Orçamento enviado. 🔥</div>
                  </div>
                </div>
              </div>
            </div>

            {/* JADI IA Card */}
            <div className="ia-card">
              <div className="ia-icon-wrapper">
                <Sparkles size={30} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: '800' }}>
                JADI - IA
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#6b7280', lineHeight: '1.5' }}>
                A Jadi conversa, entende o contexto comercial, responde dúvidas com base em PDFs e agenda reuniões como seu melhor atendente humano.
              </p>
              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20conhecer%20a%20IA%20Jadi%20da%20JPX%20Soluções!"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ width: '100%', borderRadius: '25px', padding: '10px 20px', fontSize: '0.85rem' }}
              >
                Conhecer a IA
              </a>
            </div>
          </div>

          {/* Bottom Row: CRM, Marketing, Integrations */}
          <div className="system-grid-bottom">
            {/* CRM Kanban */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '15px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ff9800', marginBottom: '10px' }}>
                  <LayoutGrid size={22} />
                  <strong style={{ fontSize: '1rem', fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}>CRM Kanban</strong>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', lineHeight: '1.5' }}>
                  O CRM da JPX Soluções não é apenas uma agenda comercial. É um verdadeiro acelerador de receitas visual.
                </p>
              </div>
              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20o%20modulo%20CRM%20Kanban!"
                target="_blank" 
                rel="noopener noreferrer"
                style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                Ver Módulo <ArrowRight size={14} />
              </a>
            </div>

            {/* Marketing */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '15px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9c27b0', marginBottom: '10px' }}>
                  <Megaphone size={22} />
                  <strong style={{ fontSize: '1rem', fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}>Marketing</strong>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', lineHeight: '1.5' }}>
                  O módulo de campanhas da JPX Soluções facilita o envio de avisos e mensagens em massa de forma profissional.
                </p>
              </div>
              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20o%20modulo%20de%20Campanhas/Marketing!"
                target="_blank" 
                rel="noopener noreferrer"
                style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                Ver Módulo <ArrowRight size={14} />
              </a>
            </div>

            {/* Integrations */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '15px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#03a9f4', marginBottom: '10px' }}>
                  <Code2 size={22} />
                  <strong style={{ fontSize: '1rem', fontFamily: 'var(--font-heading)', color: 'var(--color-dark)' }}>Integrações</strong>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', lineHeight: '1.5' }}>
                  Conecte seu sistema e dispare notificações automáticas de cobrança, segundas vias e alertas de faturamento.
                </p>
              </div>
              <a 
                href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20receber%20a%20documentacao%20de%20integracoes!"
                target="_blank" 
                rel="noopener noreferrer"
                style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                Ver Documentação <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Grid Section */}
      <section className="section">
        <div className="glow-blob" style={{ bottom: '10%', right: '5%' }}></div>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Conexões Inteligentes</span>
            <h2 className="section-title">Integrado com os maiores sistemas do mercado</h2>
            <p className="section-subtitle">
              Evite trabalhos repetitivos. Automatize o envio de cobranças, segundas vias e o sincronismo do seu funil de CRM.
            </p>
          </div>

          <IntegrationsGrid />
        </div>
      </section>

      {/* Testimonials (Depoimentos) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Prova Social</span>
            <h2 className="section-title">O que dizem os clientes da JPX Soluções</h2>
            <p className="section-subtitle">
              Centenas de empresas simplificaram seus atendimentos e aumentaram o faturamento.
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-quote">
                "Como sempre, a JPx vem sendo muito prestativa em atender nossa equipe e tirar todas nossas dúvidas. 
                Melhor suporte e custo-benefício do mercado, sem demora para atender minha empresa."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar-circle">M</div>
                <div className="user-info">
                  <span className="user-name">Maria Conceição</span>
                  <span className="user-title">Diretora de Operações</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <p className="testimonial-quote">
                "Muito obrigado meu amigo! Irei indicar a empresa de vocês pela atenção e profissionalismo para os clientes, nota 1.000. 
                Consigo ter vários atendentes simultaneamente no mesmo número de WhatsApp."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar-circle">G</div>
                <div className="user-info">
                  <span className="user-name">Gustavo Brandão</span>
                  <span className="user-title">Gerente de Vendas</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <p className="testimonial-quote">
                "As integrações com nosso financeiro Asaas funcionam perfeitamente. O robô emite os boletos automaticamente 
                reduzindo a inadimplência e agilizando as tarefas recorrentes que fazíamos manualmente."
              </p>
              <div className="testimonial-user">
                <div className="user-avatar-circle">P</div>
                <div className="user-info">
                  <span className="user-name">Paulo Rezende</span>
                  <span className="user-title">Gerente Financeiro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="section" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Perguntas Frequentes</span>
            <h2 className="section-title">Dúvidas Frequentes</h2>
            <p className="section-subtitle">
              Ficou com alguma dúvida? Confira as respostas para as perguntas mais comuns de nossos clientes.
            </p>
          </div>

          <FaqSection />
        </div>
      </section>

      {/* Call to action Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2 className="cta-title">Pronto para transformar seu atendimento?</h2>
          <p className="cta-desc">
            Cadastre-se hoje e comece a atender seus clientes de forma automatizada, profissional e rápida.
          </p>
          <a 
            href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20iniciar%20o%20teste%20da%20plataforma%20JPX%20Soluções!"
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-dark btn-lg pulse-glow"
          >
            COMEÇAR AGORA
          </a>
        </div>
      </section>
        </>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-logo">
                JPX <span className="footer-logo-accent">Soluções</span>
              </div>
              <p className="footer-desc">
                Soluções avançadas em comunicação Omnichannel, Chatbots inteligentes 24h e painel Kanban CRM integrado para pequenas, médias e grandes empresas.
              </p>
            </div>

            <div className="footer-col">
              <div className="footer-col-title">Links Úteis</div>
              <ul className="footer-list">
                <li><a href="#inicio" className="footer-link">Início</a></li>
                <li><a href="#funcionalidades" className="footer-link">Funcionalidades</a></li>
                <li><a href="#crm" className="footer-link">CRM Kanban</a></li>
                <li><a href="#simulador" className="footer-link">Simulador</a></li>
                <li><a href="#planos" className="footer-link">Planos</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <div className="footer-col-title">Suporte</div>
              <ul className="footer-list">
                <li><a href="#faq" className="footer-link">Dúvidas Frequentes</a></li>
                <li><a href="https://app.jpxsolucoes.com.br/login.html" target="_blank" rel="noopener noreferrer" className="footer-link">Área do Cliente</a></li>
                <li><a href="https://wa.me/5592993744592" target="_blank" rel="noopener noreferrer" className="footer-link">Falar com Suporte</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <div className="footer-col-title">Contato & Endereço</div>
              <div className="footer-list">
                <div className="footer-contact-item">
                  <MapPin size={18} className="footer-contact-icon" />
                  <span>Estrada Otaviano de melo, nº 260 - Autazes - AM</span>
                </div>
                <div className="footer-contact-item">
                  <Phone size={18} className="footer-contact-icon" />
                  <span>(92) 99374-4592</span>
                </div>
                <div className="footer-contact-item">
                  <FileText size={18} className="footer-contact-icon" />
                  <span>CNPJ: 038.272.801/0001-89</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              Todos os direitos reservados a JPX Soluções &copy; {currentYear}
            </div>
            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              Orgulhosamente criado por <strong style={{ color: 'white' }}>JPX Soluções</strong>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
