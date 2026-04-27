import React from 'react';
import { motion } from 'framer-motion';

export default function Markets() {
  return (
    <section id="manufacturers" className="market-section">
      <div className="container">
        <span className="section-subtitle">06. Mercado</span>
        <h2 className="section-title">O Mercado Global</h2>

        <div className="market-split">
          {/* Fabricantes de Chips - Vem da Esquerda */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.10, type: "spring" }}
            className="market-box dark"
          >
            <h3>As Mentes (GPUs)</h3>
            <p>Os chips gráficos, responsáveis pelo processamento visual da placa de vídeo, são produzidos principalmente por NVIDIA, AMD e Intel. Essas empresas desenvolvem a tecnologia central que determina desempenho, recursos gráficos e eficiência energética.
                A NVIDIA destaca-se pelo alto desempenho, especialmente em jogos, inteligência artificial e tecnologias avançadas, como ray tracing e DLSS.
                A AMD é reconhecida pela boa relação entre custo e desempenho, com a linha Radeon bastante competitiva em diferentes segmentos.
                A Intel ingressou de forma mais recente no mercado de placas dedicadas com a linha Arc, oferecendo novas opções para usuários de entrada e intermediários.
                Essas empresas são consideradas as principais fabricantes de chips gráficos porque lideram a inovação tecnológica e fornecem a base de grande parte das placas de vídeo disponíveis no mercado mundial.
            </p>
            <div className="chip-tags">
              <span className="tag nv">NVIDIA</span>
              <span className="tag am">AMD</span>
              <span className="tag in">Intel</span>
            </div>
          </motion.div>

          {/* Montadoras - Vem da Direita */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.10, type: "spring" }}
            className="market-box light"
          >
            <h3>As Construtoras</h3>
            <p>São empresas que montam o produto final comercializado ao consumidor. Elas utilizam chips gráficos desenvolvidos por outras companhias e adicionam componentes como sistema de refrigeração, memória, acabamento, conectores e design próprio. Entre as principais marcas do setor destacam-se: ASUS, Gigabyte, MSI, Galax, Sapphire, XFX, PowerColor e ASRock.
                A ASUS é reconhecida pela alta qualidade de construção e por linhas voltadas ao alto desempenho. A Gigabyte possui ampla variedade de modelos e forte presença internacional. A MSI é conhecida pelos eficientes sistemas de refrigeração e pela durabilidade de seus produtos. A Galax tornou-se popular por oferecer modelos
                competitivos e bom custo-benefício.
                No segmento de placas baseadas em chips AMD, marcas como Sapphire, XFX e PowerColor possuem tradição e boa reputação entre os consumidores. Já a ASRock ampliou sua participação no mercado com modelos acessíveis e competitivos.
                Essas marcas são consideradas principais devido à tradição no setor, qualidade dos produtos, variedade de opções, suporte técnico e constante atualização tecnológica.
            </p>
            <div className="brand-cloud">
              <span>ASUS</span> <span>MSI</span> <span>GIGABYTE</span> <span>GALAX</span>
            </div>
          </motion.div>
        </div>

        {/* Bloco Especial NVIDIA - Surge de baixo com brilho */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="nvidia-val-card"
        >
          <div className="nvidia-glitch-title">O IMPÉRIO NVIDIA</div>
          <div className="val-grid">
            <div className="val-item">
              <h4>Monopólio em IA</h4>
              <p>Dono de 80% do mercado de chips para data centers e modelos como ChatGPT.</p>
            </div>
            <div className="val-item">
              <h4>Valor de Trilhões</h4>
              <p>Sua tecnologia é a base da nova economia digital, valendo mais que países inteiros.</p>
            </div>
            <div className="val-item">
              <h4>CUDA Ecosystem</h4>
              <p>Não apenas hardware: o software CUDA prende desenvolvedores ao seu sistema.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}