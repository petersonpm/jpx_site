import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FaqSection.css';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Consigo fazer integração com meu sistema atual?',
      answer: 'Com a plataforma JPx Soluções, é totalmente possível integrar sistemas existentes na sua empresa. Nos conectamos nativamente com ferramentas populares como RD STATION, ASAAS, COBRE FÁCIL, NIMBLY, SUPERLÓGICA, HUBSOFT e muito mais. Isso permite o envio automático de 2ª via de boletos, chave Pix, e-mail marketing e sincronização de dados do CRM.'
    },
    {
      question: 'Meu plano dá direito a quais integrações?',
      answer: 'Desde o plano Basic ao plano Pró, a plataforma disponibiliza para você a integração unificada de múltiplos canais como WhatsApp, Instagram, Telegram, Facebook Messenger e o Chat (Widget) para o seu site. Todos esses canais concentram suas mensagens em uma única tela de atendimento para sua equipe.'
    },
    {
      question: 'Consigo ter mais de um WhatsApp na minha plataforma?',
      answer: 'Sim, você pode ter quantos números de WhatsApp quiser em uma única plataforma, basta adicioná-los! Além disso, é possível gerenciar e segmentar diferentes empresas, marcas ou departamentos (ex: Comercial, Suporte, Financeiro) de forma independente em uma única dashboard integrada.'
    },
    {
      question: 'Como funciona o cancelamento? Há fidelidade contratual?',
      answer: 'Não, a JPx Soluções não possui qualquer contrato de fidelidade ou taxas de rescisão! Sua assinatura é mensal e você pode solicitar o cancelamento a qualquer momento que desejar, sem custos adicionais ou multas.'
    },
    {
      question: 'Posso usar a plataforma no celular?',
      answer: 'Com certeza! A plataforma JPx Soluções foi projetada para ser responsiva e pode ser acessada de qualquer lugar direto pelo navegador de internet. Nós também disponibilizamos um aplicativo nativo completo para telefones Android, e a versão para iOS está em desenvolvimento (sendo possível utilizar a versão web mobile otimizada com a mesma qualidade no iPhone!).'
    },
    {
      question: 'Sou obrigado a utilizar o robô de chatbot (mensagens automáticas)?',
      answer: 'Não, o uso de Chatbot é opcional e está incluso em todos os nossos planos sem nenhuma taxa adicional. Você pode configurar o sistema para operar com atendimento 100% humano, 100% automatizado, ou híbrido (onde o robô faz a triagem inicial e direciona para os atendentes humanos nos departamentos corretos).'
    }
  ];

  const toggleFaq = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="faq-accordion">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div 
            key={index} 
            className={`faq-item ${isOpen ? 'open' : ''}`}
          >
            <button 
              className="faq-question" 
              onClick={() => toggleFaq(index)}
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <ChevronDown className="faq-icon" size={18} />
            </button>
            <div className="faq-answer-wrapper">
              <div className="faq-answer">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
