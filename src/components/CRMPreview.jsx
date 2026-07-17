import React, { useState } from 'react';
import { Plus, ChevronRight, CheckCircle2, MessageSquare, Instagram, Globe, HelpCircle, ArrowRightLeft } from 'lucide-react';
import './CRMPreview.css';

export default function CRMPreview() {
  const [cards, setCards] = useState([
    {
      id: 1,
      name: 'Fernanda Costa',
      desc: 'Interesse no plano Basic para WhatsApp',
      channel: 'Instagram',
      status: 0,
      tag: 'Vendas',
      protocol: '284910'
    },
    {
      id: 2,
      name: 'Clínica Sorriso',
      desc: 'Dúvidas sobre atendimento multi-agente',
      channel: 'WhatsApp',
      status: 0,
      tag: 'Suporte',
      protocol: '951230'
    },
    {
      id: 3,
      name: 'Lucas Lima',
      desc: 'Configurando chatbot e menus rápidos',
      channel: 'Site',
      status: 1,
      tag: 'Onboarding',
      protocol: '150493'
    },
    {
      id: 4,
      name: 'Mercado Central',
      desc: 'Faturamento integrado com Asaas concluído',
      channel: 'WhatsApp',
      status: 2,
      tag: 'Financeiro',
      protocol: '883921'
    }
  ]);

  const [notification, setNotification] = useState('');

  // Channel icon helper
  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'WhatsApp':
        return <MessageSquare size={16} style={{ color: '#25d366' }} title="WhatsApp" />;
      case 'Instagram':
        return <Instagram size={16} style={{ color: '#e1306c' }} title="Instagram Direct" />;
      case 'Site':
        return <Globe size={16} style={{ color: '#116dff' }} title="Web Chat" />;
      default:
        return <HelpCircle size={16} />;
    }
  };

  // Move card to next stage
  const moveCard = (id) => {
    setCards(prev =>
      prev.map(card => {
        if (card.id === id) {
          const nextStatus = Math.min(card.status + 1, 2);
          
          // Trigger notifications on status changes
          if (nextStatus === 1) {
            showNotification(`Atendimento iniciado para *${card.name}*. Protocolo #${card.protocol} ativo.`);
          } else if (nextStatus === 2 && card.status !== 2) {
            showNotification(`🎉 Sucesso! Atendimento de *${card.name}* finalizado. Cadastro salvo no CRM e integrado ao ASAAS.`);
          }

          return { ...card, status: nextStatus };
        }
        return card;
      })
    );
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification('');
    }, 4500);
  };

  // Add random demo lead
  const addDemoLead = () => {
    const demoNames = [
      'Padaria Pão Quente',
      'Auto Peças Manaus',
      'Dra. Camila Ramos',
      'Lojas Continental',
      'Academia FitLife'
    ];
    const demoChannels = ['WhatsApp', 'Instagram', 'Site'];
    const demoDescs = [
      'Solicitou orçamento de chatbot personalizado',
      'Dúvida sobre integração de boletos',
      'Quer testar envio em massa',
      'Entrou em contato pelo chat do site',
      'Quer migrar de outro sistema de CRM'
    ];
    const demoTags = ['Vendas', 'Suporte', 'Integração', 'Migração'];

    const randomName = demoNames[Math.floor(Math.random() * demoNames.length)];
    const randomChannel = demoChannels[Math.floor(Math.random() * demoChannels.length)];
    const randomDesc = demoDescs[Math.floor(Math.random() * demoDescs.length)];
    const randomTag = demoTags[Math.floor(Math.random() * demoTags.length)];
    const randomProtocol = Math.floor(100000 + Math.random() * 900000);

    const newLead = {
      id: Date.now(),
      name: randomName,
      desc: randomDesc,
      channel: randomChannel,
      status: 0,
      tag: randomTag,
      protocol: String(randomProtocol)
    };

    setCards(prev => [...prev, newLead]);
    showNotification(`🆕 Novo contato *${randomName}* recebido via ${randomChannel}! Salvo automaticamente.`);
  };

  const columns = [
    { title: 'Novos Contatos', status: 0 },
    { title: 'Em Atendimento', status: 1 },
    { title: 'Finalizado', status: 2 }
  ];

  return (
    <div className="crm-container">
      {/* Header Actions */}
      <div className="crm-header-actions">
        <div className="crm-title-small">
          <ArrowRightLeft size={20} className="pulse-glow" style={{ color: 'var(--color-primary)' }} />
          <span>Atendimento Automatizado & Funil Kanban</span>
        </div>
        <button className="btn btn-primary btn-sm" onClick={addDemoLead} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
          <Plus size={16} /> Simular Novo Lead
        </button>
      </div>

      {/* Notification Banner */}
      {notification && (
        <div className="crm-integration-alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} style={{ color: '#25d366', flexShrink: 0 }} />
            <span>
              {notification.split('*').map((part, i) => i % 2 === 1 ? <strong key={i}>{part}</strong> : part)}
            </span>
          </div>
        </div>
      )}

      {/* Board */}
      <div className="crm-board">
        {columns.map(col => {
          const colCards = cards.filter(card => card.status === col.status);
          return (
            <div key={col.status} className="crm-column">
              <div className="crm-column-header">
                <span className="crm-column-title">
                  {col.title}
                </span>
                <span className="crm-column-count">{colCards.length}</span>
              </div>
              
              {colCards.length === 0 ? (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: '#666',
                  fontSize: '0.8rem',
                  border: '1px dashed rgba(255,255,255,0.05)',
                  borderRadius: '8px',
                  padding: '40px 10px',
                  textAlign: 'center'
                }}>
                  Arraste ou crie leads para preencher
                </div>
              ) : (
                colCards.map(card => (
                  <div key={card.id} className="crm-card" onClick={() => moveCard(card.id)}>
                    <div className="crm-card-channel">
                      {getChannelIcon(card.channel)}
                    </div>
                    <div className="crm-card-name">{card.name}</div>
                    <div className="crm-card-desc">{card.desc}</div>
                    
                    <div className="crm-card-footer">
                      <span className="crm-card-tag">{card.tag}</span>
                      {card.status < 2 ? (
                        <span className="crm-card-next">
                          Avançar <ChevronRight size={14} />
                        </span>
                      ) : (
                        <span className="crm-card-next" style={{ color: '#25d366' }}>
                          Concluído ✓
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: 'center', color: '#666', fontSize: '0.8rem', marginTop: '5px' }}>
        💡 <em>Clique nos cartões para simular a mudança de status do lead do início ao fechamento do negócio!</em>
      </div>
    </div>
  );
}
