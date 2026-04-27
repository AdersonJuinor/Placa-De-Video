import React from 'react';
import { motion } from 'framer-motion';

export default function Models() {
  const gpuModels = [
    { name: "IBM VGA (1987)", feature: "O Início da Padronização", desc: "Criou um padrão de vídeo com resolução 640x480 e 256 cores, definindo a base para os PCs modernos." },
    { name: "3DFX Voodoo Graphics (1996)", feature: "O 3D Chega nos Jogos", desc: "Foi uma das primeiras placas focadas só em aceleração 3D por hardware." },
    { name: "NVIDIA GeForce 256 (1999)", feature: "Nasce o Termo GPU", desc: "Primeira a ter Transform and Lighting (T & L) direto no hardware." },
    { name: "AMD Radeon RX 580 (2017)", feature: "O Boom da Mineração", desc: "A arquitetura Polaris era muito boa em cálculos paralelos." },
    { name: "NVIDIA GTX 1080 Ti (2017)", feature: "A Placa Faz Tudo", desc: "Entregou muito desempenho com 11GB de VRAM por um preço competitivo para a  época." },
    { name: "NVIDIA RTX 4090 (2022)", feature: "Era da Inteligência Artificial", desc: "Arquitetura Ada Lovelace com Tensor Cores específicos para IA e Ray Tracing avançado." }
  ];

  return (
    <section id="models" className="history-section">
      <div className="container">
        <span className="section-subtitle">09. Modelos</span>
        <h2 className="section-title">Modelos que Mudaram o Mundo</h2>

        <div className="timeline-container">
          {/* Linha central vertical */}
          <div className="timeline-line"></div>

          {gpuModels.map((gpu, i) => (
            <motion.div 
              key={i} 
              className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{gpu.name.match(/\((.*?)\)/)[1]}</span>
                <h4>{gpu.name.split(' (')[0]}</h4>
                <span className="feature-tag">{gpu.feature}</span>
                <p>{gpu.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}