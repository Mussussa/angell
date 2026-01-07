import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient'; // Importa a conexão que criamos acima
import '../App.css';

const Gallery = () => {
  // Estado para guardar os dados vindos do banco
  const [acontecimentos, setAcontecimentos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // useEffect executa a busca assim que o componente aparece na tela
  useEffect(() => {
    const buscarDados = async () => {
      try {
        setCarregando(true);
        // Busca na tabela 'acontecimentos' todas as colunas (*)
        const { data, error } = await supabase
          .from('acontecimentos')
          .select('*')
          .order('id', { ascending: false }); // Mostra os novos primeiro

        if (error) throw error;
        setAcontecimentos(data);
      } catch (error) {
        console.error("Erro ao buscar dados:", error.message);
      } finally {
        setCarregando(false);
      }
    };

    buscarDados();
  }, []);

  if (carregando) {
    return <p style={{ textAlign: 'center', padding: '20px' }}>Carregando galeria...</p>;
  }

  return (
    <div className="gallery-grid">
      {/* Se não houver nada no banco, mostra uma mensagem amigável */}
      {acontecimentos.length === 0 ? (
        <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>Nenhum acontecimento postado ainda.</p>
      ) : (
        acontecimentos.map((item) => (
          <div key={item.id} className="gallery-card">
            <div className="gallery-image-container">
              {/* Agora usamos a coluna imagem_url do seu banco de dados */}
              <img src={item.imagem_url} alt={item.titulo} />
            </div>
            <div className="gallery-info">
              <h3>{item.titulo}</h3>
              <p className="event-desc">{item.descricao}</p>
              <div className="client-comment">
                <i className="fas fa-quote-left"></i>
                <span>{item.comentario}</span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Gallery;