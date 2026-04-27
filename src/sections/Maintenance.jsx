import React from 'react';
import { motion } from 'framer-motion';

export default function Maintenance() {
  return (
    <section id="maintenance" className="maintenance-section">
      <div className="container">
        <span className="section-subtitle">11. Manutenção</span>
        <h2 className="section-title">Conservação e Vida Útil</h2>
        
        <p className="intro-text">
          A manutenção da placa de vídeo é importante para manter o desempenho e aumentar a vida útil do componente. Por ser uma peça que realiza processamento intenso, a GPU gera muito calor. Por isso, o controle térmico é o principal ponto de atenção na sua conservação.
        </p>

        <div className="maintenance-mural">
          
          {/* PARTE 1: CUIDADOS BÁSICOS */}
          <motion.div className="mural-column" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
            <h3 className="column-title">1. Cuidados Básicos e Preventivos</h3>
            
            <div className="mural-card">
              <h4>Limpeza Periódica</h4>
              <p>O acúmulo de poeira nos coolers, dissipadores e ventoinhas atrapalha a dissipação de calor e eleva a temperatura da placa. O recomendado é fazer uma limpeza a cada 6 a 12 meses, dependendo do ambiente. Um local com mais poeira exige limpezas mais frequentes. Para isso, usa-se ar comprimido e pincéis antiestáticos para não danificar os componentes.</p>
            </div>

            <div className="mural-card">
              <h4>Troca de Pasta Térmica</h4>
              <p>A pasta térmica faz a transferência de calor entre o chip gráfico e o dissipador. Com o tempo, ela resseca e perde eficiência. A recomendação geral é trocar a cada 12 a 24 meses, sempre usando uma pasta de boa qualidade. Isso ajuda a reduzir a temperatura em vários graus.</p>
            </div>

            <div className="mural-card">
              <h4>Thermal Pads e Fluxo de Ar</h4>
              <p>Os thermal pads são responsáveis por resfriar as memórias VRAM e os VRMs. Se estiverem ressecados ou quebradiços, o contato com o dissipador fica ruim e esses componentes esquentam demais. Nesse caso, é preciso substituir por pads novos com a espessura exata indicada pelo fabricante. Acompanhar a temperatura da GPU é fundamental. Programas como o MSI Afterburner permitem ver os dados em tempo real e identificar superaquecimento antes que ele cause danos. Além disso, o gabinete precisa ter um bom fluxo de ar, com fans de entrada e saída bem posicionados, para ajudar na refrigeração geral.</p>
            </div>
          </motion.div>

          {/* PARTE 2: SEGURANÇA */}
          <motion.div className="mural-column safety-theme" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
            <h3 className="column-title">2. Cuidados de Segurança Durante a Manutenção</h3>
            <div className="safety-list">
              <div className="safety-item">
                <strong>Energia:</strong> Retirar o cabo de força da tomada para eliminar qualquer risco de choque ou curto-circuito.


              </div>
              <div className="safety-item">
                <strong>Estática:</strong> O ideal é usar uma pulseira antiestática ou tocar em uma parte metálica do gabinete antes de manusear a placa.

              </div>
              <div className="safety-item">
                <strong>Delicadeza:</strong>  Componentes da GPU são frágeis. Força excessiva pode quebrar conectores ou trilhas. Na limpeza, é importante não mover ou remover os thermal pads sem necessidade, pois isso prejudica o contato térmico.

              </div>
            </div>
          </motion.div>

          {/* PARTE 3: MANUTENÇÃO PROFUNDA */}
          <motion.div className="mural-column deep-theme" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
            <h3 className="column-title">03. Quando Aprofundar</h3>
            <p className="deep-desc">A manutenção completa, que envolve desmontar a placa, não precisa ser feita sempre. Ela é necessária quando aparecem sinais claros de problema, como:</p>
            <ul className="deep-list">
              <li>Aumento constante da temperatura, mesmo com os fans (ventoinhas) no máximo.</li>
              <li>Travamentos ou quedas de desempenho em jogos e programas pesados.</li>
              <li>Artefatos na tela: falhas gráficas, como quadrados coloridos ou linhas na imagem.</li>
            </ul>
            <div className="pro-tip">
              <strong>Dica Pro:</strong> Nesses casos, uma limpeza interna profunda e a troca da pasta térmica e dos thermal pads  costumam resolver o problema. Para limpar a placa de circuito, usa-se álcool isopropílico com concentração de 90% ou mais, pois ele evapora rápido e não deixa resíduos. A manutenção de uma GPU se baseia em ações preventivas simples. Limpeza periódica, troca de pasta térmica, monitoramento das temperaturas e um bom fluxo de ar no gabinete são suficientes para garantir que a placa funcione bem por anos. A manutenção profunda só deve ser feita quando há sintomas de superaquecimento ou falha, sempre com atenção aos cuidados de segurança para não danificar o hardware.
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
} 