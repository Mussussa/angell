import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "../App.css";

const Gallery = () => {
  const [acontecimentos, setAcontecimentos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // ESTADO PARA O MODAL (TELA CHEIA)
  const [fotoSelecionada, setFotoSelecionada] = useState(null);

  useEffect(() => {
    const buscarDados = async () => {
      try {
        setCarregando(true);
        const { data, error } = await supabase
          .from("acontecimentos")
          .select("*")
          .order("id", { ascending: false });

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
    return (
      <div className="loader-infantil">
        <p>🎨 Carregando nossa galeria mágica...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="section-title">Nossas Aventuras</h2>

      <div className="gallery-grid">
        {acontecimentos.length === 0 ? (
          <p style={{ textAlign: "center", gridColumn: "1/-1" }}>
            Ainda não temos fotos novas, volte logo! 🌟
          </p>
        ) : (
          acontecimentos.map((item) => (
            <div
              key={item.id}
              className="gallery-card"
              onClick={() => setFotoSelecionada(item)} // Abre o modal
              style={{ cursor: "zoom-in" }}
            >
              <div className="gallery-image-container">
                {item.tipo === "video" ? (
                  <video
                    src={item.imagem_url}
                    className="gallery-video-preview"
                    autoPlay // Começa sozinho
                    muted // Obrigatório para o autoplay funcionar
                    loop // Não para de tocar
                    playsInline // Importante para iPhones/iOS
                  />
                ) : (
                  <img src={item.imagem_url} alt={item.titulo} />
                )}

                <div className="gallery-overlay-icon">
                  <i
                    className={
                      item.tipo === "video"
                        ? "fas fa-play"
                        : "fas fa-search-plus"
                    }
                  ></i>
                </div>
              </div>
              <div className="gallery-info">
                <h3>{item.titulo}</h3>
                <p className="event-desc">{item.descricao}</p>
                {item.comentario && (
                  <div className="client-comment">
                    <i className="fas fa-heart"></i>
                    <span>{item.comentario}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL DE TELA CHEIA (LIGHTBOX) */}
      {fotoSelecionada && (
        <div
          className="image-modal-overlay"
          onClick={() => setFotoSelecionada(null)}
        >
          <div
            className="image-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setFotoSelecionada(null)}
            >
              &times;
            </button>

            {/* LÓGICA DO MODAL: Mostra o player de vídeo com controles se for vídeo */}
            {fotoSelecionada.tipo === "video" ? (
              <video
                src={fotoSelecionada.imagem_url}
                controls
                autoPlay
                style={{
                  width: "100%",
                  maxHeight: "70vh",
                  borderRadius: "15px",
                }}
              />
            ) : (
              <img
                src={fotoSelecionada.imagem_url}
                alt={fotoSelecionada.titulo}
              />
            )}

            <div className="modal-caption">
              <h3>{fotoSelecionada.titulo}</h3>
              <p>{fotoSelecionada.descricao}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
