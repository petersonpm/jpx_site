import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  MessageSquare, 
  Activity, 
  PhoneCall, 
  FileDown, 
  Users2, 
  Timer, 
  Send, 
  Info, 
  Check, 
  Lock,
  Heart,
  Volume2
} from 'lucide-react';
import './ServiceApiOficial.css';

export default function ServiceApiOficial({ onBack }) {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDownloadPDF = () => {
    alert('JPX Soluções: Iniciando o download da apresentação oficial da API Oficial da Meta (PDF)...');
    // Simulate file download trigger
    const link = document.createElement('a');
    link.href = '#';
    link.click();
  };

  return (
    <div className="api-oficial-page">
      {/* Back navigation header */}
      <div style={{
        backgroundColor: 'var(--color-dark)',
        padding: '15px 20px',
        borderBottom: '1px solid rgba(158, 217, 30, 0.15)',
        position: 'fixed',
        top: '80px',
        left: 0,
        width: '100%',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <button 
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-primary-light)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            fontFamily: 'var(--font-heading)',
            fontWeight: '700',
            fontSize: '0.9rem'
          }}
        >
          <ArrowLeft size={18} /> Voltar para o Início
        </button>
      </div>

      {/* Hero Section */}
      <section className="api-hero">
        <div className="container">
          <div className="api-hero-grid">
            <div className="api-hero-content">
              <div>
                <span className="section-tag" style={{ backgroundColor: 'rgba(158, 217, 30, 0.15)', color: 'var(--color-primary)' }}>
                  ★ API OFICIAL META
                </span>
              </div>
              <h1 className="api-hero-title">
                Atendimento <span className="text-highlight">Oficial</span> & Estabilidade Garantida
              </h1>
              <p className="api-hero-desc">
                Migre para a infraestrutura oficial do WhatsApp (Cloud API da Meta). 
                Tenha múltiplos atendentes simultâneos, menus com botões interativos e reduza drasticamente o risco de banimento do seu número.
              </p>
              
              <div className="api-hero-badges">
                <div className="api-hero-badge-item">
                  <ShieldCheck size={16} style={{ color: 'var(--color-primary)' }} />
                  <span>Estabilidade Meta®</span>
                </div>
                <div className="api-hero-badge-item">
                  <Lock size={16} style={{ color: 'var(--color-primary)' }} />
                  <span>Segurança Máxima</span>
                </div>
              </div>

              <div className="hero-actions" style={{ marginTop: '10px' }}>
                <a 
                  href="https://wa.me/5592993744592?text=Olá,%20gostaria%20de%20agendar%20uma%20demonstração%20da%20API%20Oficial%20da%20Meta!"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary pulse-glow"
                >
                  Agendar uma Demonstração
                </a>
                <button onClick={onBack} className="btn btn-secondary" style={{ borderColor: '#b2b896', color: '#b2b896' }}>
                  Ver Planos
                </button>
              </div>
            </div>

            {/* Illustration / Graphic mockup */}
            <div className="api-hero-img-container">
              {/* simulated call center graphic card */}
              <div style={{
                background: 'linear-gradient(135deg, #212605 0%, #131702 100%)',
                borderRadius: '16px',
                border: '2px solid rgba(158, 217, 30, 0.15)',
                padding: '40px 30px',
                position: 'relative',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4), var(--shadow-glow-strong)',
                minHeight: '320px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: '15px'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(158, 217, 30, 0.1)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-glow)'
                }}>
                  <ShieldCheck size={40} />
                </div>
                
                <h3 style={{ color: 'white', fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>
                  Verificação de Perfil Concluída
                </h3>
                <p style={{ color: '#b2b896', fontSize: '0.85rem', maxWidth: '300px' }}>
                  Conexão autorizada pela Meta® em infraestrutura dedicada em nuvem.
                </p>

                {/* Account Health floating label */}
                <div className="api-health-tag">
                  <Activity size={18} style={{ color: '#25d366' }} />
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.65rem', color: '#888', fontWeight: 'bold' }}>SAÚDE DA CONTA</div>
                    <div style={{ fontSize: '0.8rem', color: 'white', fontWeight: 'bold' }}>Classificação: Alta ✅</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro info box */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="container">
          <div className="api-features-intro">
            <span className="section-tag">Por que a API Oficial?</span>
            <h2 className="section-title">O WhatsApp comum não foi feito para negócios</h2>
            <p className="section-subtitle">
              Garanta estabilidade total, profissionalismo e segurança jurídica para sua empresa crescer sem medo de bloqueios.
            </p>
          </div>

          <div className="api-features-grid">
            {/* Advantage 1 */}
            <div className="api-feature-card">
              <div className="api-feature-icon-wrapper">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="api-feature-title">Menos Risco de Banimento</h3>
                <p className="api-feature-desc">
                  Desenvolvida pela própria Meta, a API Oficial elimina os riscos de bloqueio gerados por extensões ou softwares de automação não-oficiais, garantindo conformidade com os termos do WhatsApp.
                </p>
              </div>
            </div>

            {/* Advantage 2 */}
            <div className="api-feature-card">
              <div className="api-feature-icon-wrapper">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="api-feature-title">Menus Interativos e Botões</h3>
                <p className="api-feature-desc">
                  Envie botões rápidos de clique e listas de opções direto nas mensagens do WhatsApp. O cliente seleciona o que deseja com apenas um toque, acelerando e simplificando o fluxo.
                </p>
              </div>
            </div>

            {/* Advantage 3 */}
            <div className="api-feature-card">
              <div className="api-feature-icon-wrapper">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 className="api-feature-title">Credibilidade & Selo Verificado</h3>
                <p className="api-feature-desc">
                  Exiba o nome da sua empresa no topo da conversa (mesmo que o cliente não tenha seu contato salvo) e possibilite a obtenção do selo verde oficial de conta comercial verificada pela Meta.
                </p>
              </div>
            </div>

            {/* Advantage 4 */}
            <div className="api-feature-card">
              <div className="api-feature-icon-wrapper">
                <Activity size={24} />
              </div>
              <div>
                <h3 className="api-feature-title">Monitoramento de Qualidade</h3>
                <p className="api-feature-desc">
                  Acompanhe a saúde do seu número e o índice de satisfação das conversas por meio de um termômetro que antecipa bloqueios e garante a ótima performance do atendimento.
                </p>
              </div>
            </div>

            {/* Advantage 5 */}
            <div className="api-feature-card">
              <div className="api-feature-icon-wrapper">
                <PhoneCall size={24} />
              </div>
              <div>
                <h3 className="api-feature-title">Conexão em Nuvem (Independente de Celular)</h3>
                <p className="api-feature-desc">
                  Não dependa de aparelhos celulares físicos conectados à internet. A API Oficial utiliza servidores dedicados da Meta, mantendo seu sistema 100% online sem instabilidades.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Download Presentation Section */}
      <section className="section" style={{ backgroundColor: 'var(--color-dark)', color: 'var(--color-light)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
            <FileDown size={45} style={{ color: 'var(--color-primary)' }} />
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '2rem', fontWeight: '800' }}>
              Material Técnico Completo
            </h2>
            <p style={{ color: '#b2b896', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Baixe nossa apresentação oficial em PDF com todos os detalhes técnicos, tabela comparativa de vantagens e as diretrizes oficiais de uso da Meta.
            </p>
            <button onClick={handleDownloadPDF} className="btn btn-primary" style={{ marginTop: '10px' }}>
              <FileDown size={18} /> BAIXAR APRESENTAÇÃO (PDF)
            </button>
          </div>
        </div>
      </section>

      {/* Requisitos de Uso / Observações */}
      <section className="section">
        <div className="container">
          <div className="api-features-intro">
            <span className="section-tag">Regras do Jogo</span>
            <h2 className="section-title">O que você precisa saber antes de ativar</h2>
            <p className="section-subtitle">
              Transparência é tudo. Entenda os requisitos estabelecidos pela Meta para o uso da API.
            </p>
          </div>

          <div className="api-requirements-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px', maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <CheckCircle2 size={20} style={{ color: 'var(--color-primary-dark)', flexShrink: 0, marginTop: '3px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '4px' }}>Verificação de BM (Business Manager)</strong>
                <span style={{ fontSize: '0.88rem', color: '#555' }}>Sua empresa precisa possuir um CNPJ ativo e a conta empresarial verificada no painel de negócios do Facebook.</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <CheckCircle2 size={20} style={{ color: 'var(--color-primary-dark)', flexShrink: 0, marginTop: '3px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '4px' }}>Não funciona em Grupos</strong>
                <span style={{ fontSize: '0.88rem', color: '#555' }}>A API Oficial destina-se exclusivamente ao contato direto (1 para 1) entre empresa e clientes. Ela não gerencia nem envia mensagens para grupos.</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <CheckCircle2 size={20} style={{ color: 'var(--color-primary-dark)', flexShrink: 0, marginTop: '3px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '4px' }}>Backup e Exclusão do App Comum</strong>
                <span style={{ fontSize: '0.88rem', color: '#555' }}>Para migrar seu número comercial para a API Oficial, o número deve ser excluído do aplicativo WhatsApp normal do celular.</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <CheckCircle2 size={20} style={{ color: 'var(--color-primary-dark)', flexShrink: 0, marginTop: '3px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '4px' }}>Monitoramento de Qualidade</strong>
                <span style={{ fontSize: '0.88rem', color: '#555' }}>Caso envie spam e receba muitas denúncias, a Meta pode limitar temporariamente a capacidade de disparo de mensagens do seu número.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regras de Comunicação / Sessões e Templates */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg-light)' }}>
        <div className="container">
          <div className="api-features-intro">
            <span className="section-tag">Custos Meta</span>
            <h2 className="section-title">Regras de Comunicação (Sessões)</h2>
            <p className="section-subtitle">
              Entenda como funciona o modelo de cobrança da própria Meta com base em conversas ativas e reativas.
            </p>
          </div>

          <div className="api-rules-grid">
            {/* Reativa */}
            <div className="api-rule-card reactive-session">
              <div className="api-rule-title" style={{ color: '#2ecc71' }}>
                <Timer size={22} /> Sessão Reativa
              </div>
              <p className="api-rule-desc">
                Iniciada quando o <strong>cliente manda a primeira mensagem</strong> para a sua empresa.
              </p>
              <ul style={{ fontSize: '0.85rem', color: '#555', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>🟢 <strong>Custo Zero</strong>: Responda livremente sem tarifas por mensagem.</li>
                <li>🕐 <strong>Janela de 24 horas</strong>: A gratuidade dura 24 horas a partir da última mensagem enviada pelo cliente.</li>
              </ul>
            </div>

            {/* Ativa */}
            <div className="api-rule-card active-session">
              <div className="api-rule-title" style={{ color: '#3498db' }}>
                <Send size={22} /> Sessão Ativa
              </div>
              <p className="api-rule-desc">
                Iniciada quando a <strong>empresa entra em contato</strong> ou responde após a janela de 24 horas.
              </p>
              <ul style={{ fontSize: '0.85rem', color: '#555', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li>📋 <strong>Templates Aprovados</strong>: Obrigatório enviar modelos pré-aprovados pela Meta.</li>
                <li>💵 <strong>Cobrança por Conversa</strong>: Tarifa cobrada por envio, tabelada diretamente pela Meta.</li>
              </ul>
            </div>
          </div>

          {/* Categories of active sessions */}
          <div className="api-categories-box" style={{ marginTop: '40px', backgroundColor: '#ffffff', borderRadius: '12px', padding: '30px', border: '1px solid rgba(33, 38, 5, 0.08)' }}>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', marginBottom: '15px', color: 'var(--color-dark)' }}>
              Categorias de Mensagens Ativas (Meta Templates)
            </h4>
            <div className="api-categories-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
              <div style={{ backgroundColor: 'var(--color-bg-light)', padding: '15px', borderRadius: '8px' }}>
                <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: '5px' }}>📢 Marketing</strong>
                <span style={{ fontSize: '0.8rem', color: '#666' }}>Promoções, ofertas, novidades e cupons para reengajamento de leads.</span>
              </div>
              <div style={{ backgroundColor: 'var(--color-bg-light)', padding: '15px', borderRadius: '8px' }}>
                <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: '5px' }}>⚙️ Utilidade</strong>
                <span style={{ fontSize: '0.8rem', color: '#666' }}>Envio de 2ª via de boletos, atualizações de pedidos e lembretes de agendamentos.</span>
              </div>
              <div style={{ backgroundColor: 'var(--color-bg-light)', padding: '15px', borderRadius: '8px' }}>
                <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: '5px' }}>🔒 Autenticação</strong>
                <span style={{ fontSize: '0.8rem', color: '#666' }}>Códigos de verificação em duas etapas (OTP), senhas temporárias e logins seguros.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calling Beta module (Page 5 and 6 of PDF) */}
      <section className="section">
        <div className="container">
          <div className="api-features-intro">
            <span className="calls-badge-beta">Versão Beta</span>
            <h2 className="section-title">Módulo de Ligações Gratuito</h2>
            <p className="section-subtitle">
              Ligação de voz integrada direto no painel da sua plataforma JPX. 
              Você não paga nada pelo nosso recurso de voz, consumindo as tarifas diretas da Meta.
            </p>
          </div>

          <div className="calls-cards-grid">
            {/* Card 1 */}
            <div className="call-card">
              <div className="call-card-icon">
                <Volume2 size={24} />
              </div>
              <h3 className="call-card-title">Chamadas Recebidas</h3>
              <div className="call-card-rate" style={{ color: '#2ecc71', backgroundColor: '#eafaf1' }}>Custo Zero</div>
              <p className="call-card-desc">
                Se o cliente iniciar uma chamada de voz para a sua empresa pelo WhatsApp, a ligação possui tarifa zero. A Meta isenta cobranças para chamadas recebidas.
              </p>
            </div>

            {/* Card 2 */}
            <div className="call-card">
              <div className="call-card-icon">
                <Send size={24} />
              </div>
              <h3 className="call-card-title">Chamadas Iniciadas</h3>
              <div className="call-card-rate" style={{ color: '#3498db', backgroundColor: '#ebf5fb' }}>Tarifa Meta</div>
              <p className="call-card-desc">
                Quando sua empresa liga para o cliente. O custo é cobrado por minuto com base na duração e país de destino do cliente. Exige opt-in prévio.
              </p>
            </div>

            {/* Card 3 */}
            <div className="call-card">
              <div className="call-card-icon">
                <Activity size={24} />
              </div>
              <h3 className="call-card-title">Não Atendidas</h3>
              <div className="call-card-rate" style={{ color: '#95a5a6', backgroundColor: '#f2f4f4' }}>Sem Cobrança</div>
              <p className="call-card-desc">
                Ligações que não forem completadas ou atendidas pelo cliente ou pela empresa não geram custos. Total transparência para sua operação.
              </p>
            </div>
          </div>

          {/* Info Alert on Voice Beta */}
          <div className="api-alert-info">
            <Info size={24} className="api-alert-icon" />
            <div className="api-alert-text">
              <strong>Atenção</strong>: O módulo de ligações está em versão de testes e, neste momento, a funcionalidade é exclusiva para números conectados à <strong>API Oficial</strong>. As cobranças pelas ligações realizadas são debitadas diretamente no cartão de crédito que você cadastrou no seu Gerenciador de Negócios da Meta.
            </div>
          </div>
        </div>
      </section>

      {/* Technical Support / Burocracia Zero */}
      <section className="section crm-section-wrapper">
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <Users2 size={45} style={{ color: 'var(--color-primary)' }} />
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '2.2rem', fontWeight: '800' }}>
              Sua empresa livre de amadorismo e burocracia
            </h2>
            <p style={{ color: '#b2b896', fontSize: '1rem', lineHeight: '1.7' }}>
              A equipe da <strong>JPX Soluções</strong> ajuda a sua empresa em todo o processo burocrático e técnico: 
              verificação da conta comercial (BM), migração do número de telefone e configuração completa do chatbot oficial.
            </p>
            <a 
              href="https://wa.me/5592993744592?text=Olá!%20Gostaria%20de%20ajuda%20para%20configurar%20a%20API%20Oficial%20da%20Meta%20no%20meu%20número." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary pulse-glow"
              style={{ marginTop: '10px' }}
            >
              Falar com Especialista JPX
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
