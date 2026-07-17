import React from 'react';
import './IntegrationsGrid.css';

export default function IntegrationsGrid() {
  const integrations = [
    {
      id: 'asaas',
      name: 'Asaas',
      letter: 'A',
      bgColor: '#e6f3ff',
      textColor: '#0066cc',
      desc: 'Envio automático de 2ª via de boletos, código de barras e chaves Pix diretamente no WhatsApp do cliente após a geração.',
      tag: 'Financeiro'
    },
    {
      id: 'rdstation',
      name: 'RD Station',
      letter: 'R',
      bgColor: '#eafaf1',
      textColor: '#2ecc71',
      desc: 'Qualificou um lead no chatbot JPX? Ele é cadastrado e atualizado na mesma hora no seu funil de vendas do RD Station CRM.',
      tag: 'Vendas & Marketing'
    },
    {
      id: 'cobrefacil',
      name: 'Cobre Fácil',
      letter: 'C',
      bgColor: '#fef5e7',
      textColor: '#e67e22',
      desc: 'Notificações automáticas de faturamento pendente, alertas de cobrança inteligente e avisos de confirmação de pagamento.',
      tag: 'Cobrança'
    },
    {
      id: 'hubsoft',
      name: 'Hubsoft',
      letter: 'H',
      bgColor: '#ebf5fb',
      textColor: '#2980b9',
      desc: 'Integração completa para provedores de internet (ISPs). Desbloqueio de sinal por confiança, emissão de faturas e chamados técnicos.',
      tag: 'Provedores / ISP'
    },
    {
      id: 'nimbly',
      name: 'Nimbly',
      letter: 'N',
      bgColor: '#f4ecf7',
      textColor: '#8e44ad',
      desc: 'Consulta simplificada de planos, faturamento direto, suporte ao assinante e automação de fluxos de novos cadastros de clientes.',
      tag: 'ERP & Gestão'
    },
    {
      id: 'superlogica',
      name: 'Superlógica',
      letter: 'S',
      bgColor: '#fdf2e9',
      textColor: '#d35400',
      desc: 'Ideal para administradoras de condomínios e imobiliárias. Envio automático de taxas condominiais e controle de recebíveis.',
      tag: 'Financeiro / Recorrência'
    }
  ];

  return (
    <div className="integrations-grid">
      {integrations.map((item) => (
        <div key={item.id} className="integration-card">
          <div 
            className="integration-icon-wrapper"
            style={{ 
              backgroundColor: item.bgColor, 
              color: item.textColor 
            }}
          >
            {item.letter}
          </div>
          <div>
            <div className="integration-title">{item.name}</div>
            <div style={{ marginTop: '4px' }}>
              <span className="integration-tag">{item.tag}</span>
            </div>
          </div>
          <div className="integration-desc">{item.desc}</div>
        </div>
      ))}
    </div>
  );
}
