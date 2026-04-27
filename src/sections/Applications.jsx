import React from 'react';
import { motion } from 'framer-motion';

export default function Applications() {
  const apps = [
    { title: "Jogos eletrônicos", desc: "Uma das aplicações mais conhecidas das placas de vídeo está nos jogos digitais. Nesse contexto, elas processam gráficos em tempo real, texturas, iluminação, sombras e efeitos visuais avançados. Quanto maior o desempenho da placa, melhor tende a ser a qualidade gráfica e a estabilidade da taxa de quadros por segundo (FPS). Exemplos de placas utilizadas: RTX 4060, RTX 4070 e Radeon RX 7600.", icon: "🎮" },
    { title: "Edição de Vídeo", desc: "Na produção audiovisual, as placas de vídeo ajudam na renderização de vídeos, aplicação de efeitos especiais, edição de imagens e exportação de arquivos em alta resolução. Isso reduz o tempo de trabalho e melhora a produtividade de criadores de conteúdo e profissionais da área. Exemplos de placas utilizadas: RTX 4070 Super, RTX 4080 e Radeon RX 7900 XT.", icon: "🎬" },
    { title: "Modelagem 3D", desc: "Softwares utilizados em arquitetura, design e engenharia dependem de bom desempenho gráfico para visualizar projetos tridimensionais e executar simulações técnicas. Nesses casos, a placa de vídeo contribui para maior fluidez e precisão no desenvolvimento dos projetos. Exemplos de placas utilizadas: RTX A4000, RTX A5000 e Radeon Pro W6800.", icon: "🏗️" },
    { title: "Inteligência Artificial", desc: "As placas de vídeo tornaram-se fundamentais no treinamento de modelos de inteligência artificial, pois conseguem realizar milhares de cálculos simultaneamente. Isso permite maior velocidade no processamento de dados e no desenvolvimento de sistemas automatizados. Exemplos de placas utilizadas: RTX 4090, NVIDIA H100 e AMD Instinct MI300.", icon: "🤖" },
    { title: "Streaming", desc: "Criadores de conteúdo utilizam placas de vídeo para transmitir jogos, aulas ou eventos ao vivo com melhor qualidade de imagem e sem sobrecarregar o processador principal do computador. Exemplos de placas utilizadas: RTX 3060, RTX 4060 e Radeon RX 7700 XT.", icon: "📡" },
    { title: "Pesquisa Científica", desc: "Universidades, laboratórios e centros de pesquisa utilizam placas de vídeo para cálculos avançados, estudos meteorológicos, medicina e simulações físicas. O uso desse hardware reduz significativamente o tempo de processamento. Exemplos de placas utilizadas: NVIDIA A100, H100 e AMD Instinct MI250.", icon: "🧬" },
    { title: "Mineração", desc: "Em determinados períodos, placas de vídeo também foram utilizadas na mineração de criptomoedas, atividade baseada em cálculos matemáticos para validação de transações digitais. Essa procura influenciou o aumento dos preços no mercado em alguns anos. Exemplos de placas utilizadas: RTX 3070, RTX 3080 e Radeon RX 6800 XT.", icon: "⛏️" }
  ];

  return (
    <section id="applications" className="apps-section-horizontal">
      <div className="container">
        <span className="section-subtitle">07. Aplicações</span>
        <h2 className="section-title">Onde o Poder é Usado</h2>
        
        <div className="apps-scroll-wrapper">
          <motion.div 
            className="apps-track"
            drag="x"
            dragConstraints={{ right: 0, left: -1500 }} // Ajuste conforme o número de cards
          >
            {apps.map((app, i) => (
              <motion.div 
                key={i} 
                className="app-card-s7"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="app-card-header">
                  <span className="app-icon">{app.icon}</span>
                  <div className="app-dot"></div>
                </div>
                <h4>{app.title}</h4>
                <p>{app.desc}</p>
                <div className="app-card-footer"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        <div className="scroll-indicator">
          <span>Arraste para explorar</span>
          <div className="indicator-line"></div>
        </div>
      </div>
    </section>
  );
}