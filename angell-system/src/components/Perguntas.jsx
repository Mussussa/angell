import React, { useState } from 'react';

const FAQ = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleFaq = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  const faqData = [
    {
      id: 1,
      pergunta: "Como funcionam as inscrições para 2026?",
      resposta: "As inscrições estão abertas! O valor é de 700 MZN. Documentos: Cópia de Cédula/BI, 2 fotos tipo passe e processo do aluno."
    },
    {
      id: 2,
      pergunta: "O ensino é realmente bilíngue?",
      resposta: "Sim! Na Angell School, nossas crianças aprendem em Português e Inglês desde a Pré-Escola (3 a 5 anos)."
    },
    {
      id: 3,
      pergunta: "Qual o valor das mensalidades?",
      resposta: "A mensalidade regular é de 850 MZN. Para o Ensino Integral (com lanche incluso), o valor é de 1800 MZN."
    },
    {
      id: 4,
      pergunta: "A escola oferece transporte?",
      resposta: "Sim, possuímos uma carrinha escolar própria para garantir o transporte seguro e confortável do seu filho."
    },
    {
      id: 5,
      pergunta: "Quais os horários de funcionamento?",
      resposta: "Manhã: 07:00-11:30 | Tarde: 12:00-16:30 | Integral: 07:00-16:30."
    }
  ];

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="section-title">Perguntas Frequentes</h2>
        <div className="faq-accordion">
          {faqData.map((item) => (
            <div key={item.id} className={`faq-card ${activeId === item.id ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(item.id)}>
                <span>{item.pergunta}</span>
                <i className={`fas ${activeId === item.id ? 'fa-minus' : 'fa-plus'}`}></i>
              </button>
              <div className="faq-answer">
                <p>{item.resposta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;