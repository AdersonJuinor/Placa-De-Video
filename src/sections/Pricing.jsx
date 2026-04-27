import React from 'react';
import { motion } from 'framer-motion';

export default function Princing() {
  const details = [
    { label: "Desempenho e poder de processamento", text: "Um dos principais fatores que influenciam o preço é o desempenho. Placas mais avançadas possuem chips gráficos mais potentes, capazes de processar grande quantidade de informações simultaneamente. Isso permite melhor desempenho em jogos, edição de vídeo, modelagem 3D e inteligência artificial. Quanto maior a capacidade de processamento, maior tende a ser o valor do produto." },
    { label: "Quantidade e tipo de memória VRAM", text: "A memória de vídeo, conhecida como VRAM, também impacta diretamente no preço. Modelos com maior quantidade de memória conseguem trabalhar melhor com texturas pesadas, resoluções elevadas e múltiplas tarefas gráficas. Além disso, memórias mais modernas e rápidas, como GDDR6 ou GDDR7, aumentam o custo de fabricação da placa." },
    { label: "Geração e tecnologias recentes", text: "Placas de vídeo de gerações mais novas costumam custar mais porque incorporam tecnologias atualizadas, melhor eficiência energética e novos recursos. Entre esses recursos estão ray tracing, inteligência artificial aplicada ao aumento de desempenho e maior compatibilidade com softwares modernos. Lançamentos recentes geralmente possuem valor inicial elevado." },
    { label: "Sistema de refrigeração e qualidade de construção", text: "Outro aspecto importante é o sistema de resfriamento. Modelos mais caros costumam utilizar ventoinhas maiores, dissipadores robustos e materiais de melhor qualidade, mantendo temperaturas menores e funcionamento mais silencioso. Além disso, placas premium normalmente apresentam componentes internos mais resistentes e maior durabilidade." },
    { label: "Marca e posicionamento no mercado", text: "A marca também influencia no preço. Empresas reconhecidas por qualidade, garantia e suporte técnico costumam comercializar produtos com valor mais alto. Além disso, algumas linhas premium oferecem design diferenciado, iluminação RGB e acabamento superior, fatores que agregam valor ao produto." },
    { label: "Oferta, procura e fatores econômicos", text: "O mercado também interfere diretamente nos preços. Quando há alta procura por placas de vídeo e pouca disponibilidade, os valores tendem a subir. Isso já ocorreu em períodos de mineração de criptomoedas e no crescimento da inteligência artificial. No Brasil, fatores como dólar elevado, impostos de importação e custos logísticos também encarecem o produto."}
  ];

  return (
    <section id="conclusion" className="conclusion-section">
      <div className="container">
        <motion.div 
          className="conclusion-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="conclusion-grid">
            
            {/* LADO ESQUERDO: TEXTO FIXO */}
            <div className="conclusion-main">
              <span className="section-subtitle">10. Mercado</span>
              <h2 className="section-title">Como escolher uma placa de vídeo</h2>
              <p>
                O preço das placas de vídeo varia de acordo com diversos fatores técnicos, econômicos e mercadológicos. Nem sempre a diferença de valor está relacionada apenas à marca, pois modelos mais caros geralmente apresentam maior desempenho, tecnologias mais recentes e componentes de melhor qualidade. Dessa forma, o custo final resulta de uma combinação entre capacidade técnica e condições do mercado.
              </p>
              <p className="secondary-text">
                Portanto, placas de vídeo custam valores diferentes porque atendem públicos distintos e apresentam níveis variados de desempenho, tecnologia e construção. Modelos básicos tendem a ser mais acessíveis, enquanto versões avançadas possuem preço maior por oferecerem recursos superiores e maior capacidade de processamento.
              </p>
            </div>

            {/* LADO DIREITO: SCROLL VERTICAL */}
            <div className="conclusion-details-scroll">
              <div className="scroll-feed">
                {details.map((item, i) => (
                  <div key={i} className="detail-feed-item">
                    <span className="detail-tag">{item.label}</span>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
              <div className="scroll-fade-indicator"></div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}