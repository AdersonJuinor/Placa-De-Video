import React from 'react';

export default function HowItWorks() {
  return (
    <section id="how-it-works">
      {/* O fundo animado fica dentro da section */}
      <div className="data-bg">
        <div className="data-particles"></div>
      </div>

      <div className="container hero-layout">
        <div className="hero-info">
          <span className="section-subtitle">03. Funcionamento</span>
          <h1 className="section-title">Como Funciona?</h1>
          <p className="info-text">
            O funcionamento da placa de vídeo baseia-se no processamento de informações gráficas enviadas pelo computador para gerar imagens na tela. Para isso, esse componente recebe dados do sistema, interpreta comandos visuais e organiza os elementos necessários para que cada imagem seja exibida corretamente no monitor.
            As imagens apresentadas são compostas por milhões de pequenos pontos chamados pixels, e cada um deles precisa receber definições de cor, brilho e posição. A placa de vídeo realiza esse gerenciamento em alta velocidade, permitindo que vídeos, animações e gráficos sejam exibidos de forma nítida e fluida.
            Nesse processo, a CPU envia comandos e dados para a placa de vídeo, informando o que deve ser exibido. Em seguida, a placa processa essas informações por meio de seu chip gráfico, organizando os pixels e gerando a imagem que será transmitida ao monitor.
            Em tarefas mais simples, como navegar na internet ou utilizar programas de escritório, esse trabalho é relativamente leve. Já em atividades mais exigentes, como jogos, modelagem 3D e edição de vídeo, a placa de vídeo precisa processar grande quantidade de dados em alta velocidade para manter imagens fluidas e detalhadas.
            Para realizar essas funções, a placa de vídeo utiliza componentes principais como o processador gráfico, a memória dedicada, os sistemas de refrigeração e as conexões de energia e vídeo. O bom funcionamento conjunto dessas partes é o que garante desempenho e qualidade visual ao computador.

          </p>
        </div>

        <div className="gpu-container">
          <img 
            src="/fun.png" 
            alt="Funcionamento GPU" 
          />
        </div>
      </div>
    </section>
  );
}