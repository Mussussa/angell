import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PriceBanner from '../components/PriceBanner';
import Gallery from '../components/Gallery';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="home-page">
      {/* 1. Menu de Navegação */}
      <Navbar />

      {/* 2. Seção de Vídeo e Boas-vindas */}
      <Hero />

      {/* 3. Banner com Preços e Localização */}
      <PriceBanner />

      {/* 4. Conteúdo Principal */}
      <main className="container">
        <section id="sobre" style={{ padding: '60px 0' }}>
          <h2 className="section-title">Nossos Serviços</h2>
          
          <div className="grid">
            <div className="card">
              <h3>Educação</h3>
              <p>Pré-Escola de 3 a 5 anos.</p>
              <p>Ensino Bilíngue: <strong>Português & Inglês</strong>.</p>
            </div>

            <div className="card">
              <h3>Qualidade</h3>
              <p>Equipa de profissionais experientes.</p>
              <p>Ambiente seguro e acolhedor.</p>
              <p>Transporte: <strong>Carrinha Escolar</strong>.</p>
            </div>

            <div className="card" id="requisitos">
              <h3>Inscrição</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li>✅ Cópia de Cédula / BI</li>
                <li>✅ 2 Fotos tipo passe</li>
                <li>✅ Processo do Aluno</li>
              </ul>
            </div>

            <div className="card" id="atividades">
              <h3>Extras</h3>
              <p>🩰 Balé | 🎵 Música | 🥋 Taekwondo</p>
            </div>
          </div>
        </section>

        <section id="acontecimentos" style={{ padding: '60px 0' }}>
          <h2 className="section-title">Acontecimentos da Instituição</h2>
          <p style={{ textAlign: 'center', marginBottom: '30px' }}>
            Fique por dentro do que acontece na Angell School
          </p>
          <Gallery />
        </section>
      </main>

      {/* 5. Rodapé com Contatos */}
      <Footer />
    </div>
  );
};

export default Home;