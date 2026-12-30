import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, RotateCcw, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import './ChatbotSimulator.css';

export default function ChatbotSimulator() {
  const chatEndRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [typing, setTyping] = useState(false);
  const [userName, setUserName] = useState('');
  const [step, setStep] = useState(0); // 0: Name, 1: Menu, 2: Detail

  // Helper to get formatted time
  const getTimeString = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Initial welcome message
  useEffect(() => {
    resetChat();
  }, []);

  // Scroll to bottom whenever messages or typing change
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typing]);

  const resetChat = () => {
    setUserName('');
    setStep(0);
    setTyping(false);
    setInputVal('');
    setMessages([
      {
        id: 1,
        sender: 'bot',
        text: 'Olá! Seja bem-vindo à JPX Soluções. 💬',
        time: getTimeString()
      },
      {
        id: 2,
        sender: 'bot',
        text: 'Para começarmos nossa demonstração, por favor, me diga: qual o seu nome? 😊',
        time: getTimeString()
      }
    ]);
  };

  const addMessage = (sender, text, options = null, type = 'text') => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        sender,
        text,
        time: getTimeString(),
        options,
        type
      }
    ]);
  };

  const handleSend = (textToSend = null) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    if (!textToSend) setInputVal(''); // Clear input if it came from typing

    // User Message
    addMessage('user', text);

    if (step === 0) {
      // Process Name
      setUserName(text);
      setStep(1);
      setTyping(true);

      setTimeout(() => {
        setTyping(false);
        addMessage('bot', `Prazer em te conhecer, *${text}*! 👋`);
        setTimeout(() => {
          setTyping(true);
          setTimeout(() => {
            setTyping(false);
            addMessage(
              'bot',
              'Como posso ajudar sua empresa hoje? Escolha uma das opções abaixo:',
              [
                { label: '🚀 Conhecer Recursos', value: 'recursos' },
                { label: '🔌 Ver Integrações', value: 'integracoes' },
                { label: '🙋 Falar com Especialista', value: 'especialista' }
              ]
            );
          }, 800);
        }, 300);
      }, 1000);
    } else {
      // If user typed custom text in menu
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        addMessage(
          'bot',
          `Entendi sua mensagem: "${text}". Para esta demonstração, por favor utilize os botões interativos para testar as ações do robô!`
        );
      }, 1000);
    }
  };

  const handleOptionClick = (option) => {
    // Add user choice as a message
    addMessage('user', option.label);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      if (option.value === 'recursos') {
        addMessage(
          'bot',
          '🔥 A JPX Soluções agiliza seu atendimento e centraliza tudo em uma única tela! Com nosso sistema você terá:\n\n' +
          '• 👥 **Atendentes Ilimitados** no mesmo número de WhatsApp.\n' +
          '• 🤖 **Chatbot Inteligente** 24h customizado.\n' +
          '• 📊 **Relatórios gerenciais** completos de performance.\n' +
          '• 📋 **Geração automática** de protocolos de atendimento.\n' +
          '• 📂 **Banco de arquivos** e muito mais!',
          [
            { label: '💳 Conhecer Planos', value: 'planos' },
            { label: '🔙 Voltar ao Menu', value: 'menu' }
          ]
        );
      } else if (option.value === 'integracoes') {
        addMessage(
          'bot',
          '🔌 Nossa plataforma integra nativamente com os sistemas que você já usa, automatizando tarefas repetitivas (como envio automático de 2ª via de boletos, notificações de cobrança e CRM):\n\n' +
          '• **Financeiro/Boletos**: Asaas, Cobre Fácil, Superlógica\n' +
          '• **CRM/Vendas**: RD Station\n' +
          '• **Provedores/ISPs**: Hubsoft, Nimbly\n\n' +
          'Isso economiza tempo e aumenta a produtividade da sua equipe!',
          [
            { label: '🙋 Falar com Especialista', value: 'especialista' },
            { label: '🔙 Voltar ao Menu', value: 'menu' }
          ]
        );
      } else if (option.value === 'especialista') {
        addMessage('bot', 'Aguarde um instante, estou gerando seu protocolo de atendimento... ⏳');
        
        setTimeout(() => {
          const protocol = Math.floor(100000 + Math.random() * 900000);
          addMessage('bot', `Protocolo gerado: *#${protocol}* 📋`, null, 'system');
          setTyping(true);

          setTimeout(() => {
            setTyping(false);
            addMessage('bot', 'Direcionando você para o departamento de suporte/vendas... 🔀');
            
            setTimeout(() => {
              setTyping(true);
              setTimeout(() => {
                setTyping(false);
                // System notification of agent joining
                addMessage('bot', 'Suporte JPX entrou no atendimento.', null, 'system');
                setTimeout(() => {
                  setTyping(true);
                  setTimeout(() => {
                    setTyping(false);
                    addMessage(
                      'bot', 
                      `Olá, *${userName || 'Cliente'}*! Sou o Peterson da JPX Soluções. 👋\n\n` +
                      'Estou aqui para tirar suas dúvidas e te ajudar a levar sua empresa para o próximo nível. Qual o seu segmento de negócio?'
                    );
                    // Celebrate successful path completion
                    confetti({
                      particleCount: 80,
                      spread: 60,
                      origin: { y: 0.8 },
                      colors: ['#9ed91e', '#212605', '#ffffff']
                    });
                  }, 1200);
                }, 300);
              }, 1500);
            }, 1000);
          }, 800);
        }, 1200);

      } else if (option.value === 'planos') {
        addMessage(
          'bot',
          '💎 Temos planos ideais para qualquer tamanho de empresa! Sem contratos de fidelidade ou taxas de cancelamento. \n\n' +
          'Você gostaria de ver os detalhes na seção de planos abaixo ou quer conversar direto com o Peterson no WhatsApp?',
          [
            { label: '👀 Ver Seção de Planos', value: 'ir_planos' },
            { label: '🟢 Chamar no WhatsApp', value: 'chamar_wa' },
            { label: '🔙 Voltar ao Menu', value: 'menu' }
          ]
        );
      } else if (option.value === 'menu') {
        addMessage(
          'bot',
          'De volta ao menu principal! Escolha a opção desejada:',
          [
            { label: '🚀 Conhecer Recursos', value: 'recursos' },
            { label: '🔌 Ver Integrações', value: 'integracoes' },
            { label: '🙋 Falar com Especialista', value: 'especialista' }
          ]
        );
      } else if (option.value === 'ir_planos') {
        addMessage('bot', 'Perfeito! Role a página um pouquinho para baixo para conferir a nossa tabela de planos detalhada. 😉');
        const planEl = document.getElementById('planos');
        if (planEl) {
          setTimeout(() => {
            planEl.scrollIntoView({ behavior: 'smooth' });
          }, 500);
        }
      } else if (option.value === 'chamar_wa') {
        addMessage('bot', 'Abrindo o contato do Peterson... 💬');
        window.open('https://wa.me/5592993744592?text=Olá%20Peterson,%20gostei%20do%20chatbot%20do%20site%20e%20quero%20conhecer%20os%20planos!', '_blank');
      }
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chatbot-wrapper">
      {/* Phone Header */}
      <div className="chatbot-header">
        <div className="chatbot-avatar" style={{ overflow: 'hidden' }}>
          <img src="/perfil-suporte.png" alt="Suporte Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span className="avatar-status"></span>
        </div>
        <div className="chatbot-info">
          <div className="chatbot-name">Robô JPX Soluções</div>
          <div className="chatbot-status">
            <span style={{ display: 'inline-block', width: '6px', height: '6px', backgroundColor: '#25d366', borderRadius: '50%' }}></span>
            online
          </div>
        </div>
        <div style={{ color: '#8696a0', display: 'flex', alignItems: 'center' }}>
          <ShieldCheck size={20} title="Atendimento Criptografado e Seguro" />
        </div>
      </div>

      {/* Chat Body */}
      <div className="chat-body">
        {messages.map((msg) => {
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="message-system">
                {msg.text}
              </div>
            );
          }

          return (
            <div key={msg.id} className={`message-bubble ${msg.sender === 'bot' ? 'message-bot' : 'message-user'}`}>
              <div style={{ whiteSpace: 'pre-line' }}>
                {/* Parse basic markdown bolding like *text* to <strong> */}
                {msg.text.split('*').map((part, index) => 
                  index % 2 === 1 ? <strong key={index}>{part}</strong> : part
                )}
              </div>
              
              {/* Render option buttons if any */}
              {msg.options && (
                <div className="chat-options">
                  {msg.options.map((opt, i) => (
                    <button 
                      key={i} 
                      className="chat-option-btn" 
                      onClick={() => handleOptionClick(opt)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
              
              <span className="message-time">{msg.time}</span>
            </div>
          );
        })}

        {/* Typing indicator */}
        {typing && (
          <div className="message-bubble message-bot">
            <div className="typing-indicator">
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Reset Chat overlay button */}
      {messages.length > 2 && (
        <button className="chat-reset-btn" onClick={resetChat}>
          <RotateCcw size={12} style={{ marginRight: '4px' }} /> Reiniciar
        </button>
      )}

      {/* Input Footer */}
      <div className="chat-footer">
        <input
          type="text"
          className="chat-input-field"
          placeholder={step === 0 ? "Digite seu nome..." : "Utilize os botões acima..."}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyPress}
          disabled={step > 0 && !typing} // Disable typing once name is set to guide them to options, but keep enabled during typing simulation
        />
        <button 
          className="chat-send-btn" 
          onClick={() => handleSend()}
          disabled={(step > 0 && !typing) || !inputVal.trim()}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
