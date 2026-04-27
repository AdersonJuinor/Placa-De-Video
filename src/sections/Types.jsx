import React from 'react';

export default function Types() {
  return (
    <section id="types">
      <div className="container">
        <span className="section-subtitle">05. Categorias</span>
        <h2 className="section-title">Tipos de Placa de Vídeo</h2>
        <div className="types-grid">
          <div className="type-card">
            <div className="badge">Uso Básico</div>
            <h4>Integradas</h4>
            <p className='info-text'>A placa de vídeo integrada é aquela incorporada ao processador ou à placa-mãe, utilizando parte da memória RAM do próprio sistema para executar tarefas gráficas. Esse tipo de solução apresenta menor consumo de energia e custo reduzido, sendo comum em notebooks e computadores voltados para atividades básicas.
                Em geral, é indicada para navegação na internet, estudos, reprodução de vídeos, programas de escritório e tarefas cotidianas que não exigem alto desempenho gráfico.
            </p>
          </div>
          <div className="type-card featured">
            <div className="badge">Alta Performance</div>
            <h4>Dedicadas</h4>
            <p className='info-text'>A placa de vídeo dedicada é um componente independente instalado no computador, possuindo processador gráfico próprio, memória exclusiva (VRAM) e sistema de refrigeração específico. Por contar com recursos próprios, oferece desempenho superior em comparação às soluções integradas.
                Esse tipo de placa é recomendado para jogos eletrônicos, edição de vídeo, modelagem 3D, renderização gráfica e demais atividades que exigem maior capacidade de processamento visual.
            </p>
          </div>
          <div className="type-card">
            <div className="badge">Workstation</div>
            <h4>Profissionais</h4>
            <p className='info-text'>As placas de vídeo profissionais são desenvolvidas para ambientes de trabalho especializados, priorizando estabilidade, precisão e compatibilidade com softwares técnicos. Geralmente são utilizadas em áreas como engenharia, arquitetura, design industrial, inteligência artificial e produção audiovisual avançada.
                Embora também possuam alto desempenho, diferenciam-se das placas convencionais por oferecer drivers otimizados e certificações específicas para aplicações profissionais.
                A escolha entre os diferentes tipos de placa de vídeo depende das necessidades do usuário. Enquanto modelos integrados atendem tarefas simples, placas dedicadas e profissionais são voltadas para usos mais exigentes e especializados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}