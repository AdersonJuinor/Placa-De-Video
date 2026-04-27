import React from 'react';
import { motion } from 'framer-motion';

export default function Guide() {
  return (
    <section id="guide" className="guide-clean-section">
      <div className="container">
        <motion.div 
          className="guide-wrapper"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">08. Guia de Escolha</span>
          <h2 className="section-title">Como Escolher sua GPU</h2>

          <div className="guide-content-box">
            {/* Parágrafo 1 */}
            <div className="guide-row">
              <div className="guide-indicator">01</div>
              <p>
                A escolha de uma placa de vídeo deve considerar, principalmente, a finalidade de uso, o orçamento disponível e a compatibilidade com o restante do computador. Nem sempre o modelo mais caro será a melhor opção, pois a necessidade varia conforme o tipo de atividade realizada pelo usuário.
              </p>
            </div>

            {/* Parágrafo 2 */}
            <div className="guide-row">
              <div className="guide-indicator">02</div>
              <p>
                Para tarefas básicas, como navegação na internet, estudos e uso de programas simples, soluções gráficas integradas costumam ser suficientes. Já para jogos, edição de vídeo, modelagem 3D e softwares profissionais, recomenda-se o uso de placas dedicadas com maior capacidade de processamento.
              </p>
            </div>

            {/* Parágrafo 3 */}
            <div className="guide-row">
              <div className="guide-indicator">03</div>
              <p>
                Outro fator importante é a resolução do monitor. Para uso em Full HD, modelos intermediários costumam atender bem. Em resoluções superiores, como Quad HD ou 4K, torna-se necessário utilizar placas mais potentes e com maior quantidade de memória de vídeo (VRAM).
              </p>
            </div>
            
            <div className="guide-decoration-line"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}