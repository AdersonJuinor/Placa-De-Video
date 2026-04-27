import React from 'react';

export default function Hero() {
  return (
    <section id="hero">
        {/* --- ELEMENTOS DE FUNDO --- */}
      <div className="hero-background">
        <div className="grid-overlay"></div>
        <div className="glow-top"></div>
        <div className="glow-bottom"></div>
      </div>

      {/* Texto de fundo gigante e estático ou com animação leve */}
      <div className="hero-bg-text">
        <h2 className="outline-text">PLACA DE VIDEO</h2>
      </div>

      <div className="container hero-layout">
        {/* Lado Esquerdo: Conteúdo */}
        <div className="hero-info">
          <span className="badge">Arquitetura</span>
          <h1>PLACA DE VIDEO</h1>
          <p>
            O companheiro essencial para gamers e criadores no PC. 
            Mantenha seu hardware atualizado e otimize seus jogos.
          </p>
        </div>

        {/* Lado Direito: Imagem da Placa */}
        <div className="gpu-container">
          <img 
            src="/placa.png" 
            alt="NVIDIA GPU" 
            className="gpu-image-side" 
          />
          <div className="gpu-glow-side"></div>
        </div>
      </div>
    </section>
  );
}