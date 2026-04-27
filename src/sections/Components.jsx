
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows } from '@react-three/drei';

// Componente para carregar o arquivo .glb
function GPUModel() {
  // Substitua pelo caminho correto do seu arquivo na pasta public
  const { scene } = useGLTF('/msi.glb'); 
  return <primitive object={scene} scale={0.5}  />;
}

export default function Components() {
  const hardwareData = [
    { title: "Graphics Processing Unit, ou Unidade de Processamento Gráfico (GPU)", desc: "A GPU (Unidade de Processamento Gráfico) é um chip de silício projetado especificamente para processar e gerar imagens. Assim como a CPU, ela é um circuito integrado microscópico formado por bilhões de transistores gravados em uma lâmina de silício, mas com uma finalidade diferente: enquanto a CPU é voltada para tarefas gerais, a GPU é otimizada para realizar muitos cálculos ao mesmo tempo, especialmente aqueles relacionados a gráficos. Esse chip funciona como o “cérebro” da placa de vídeo. Sua arquitetura é composta por centenas ou milhares de núcleos menores, capazes de executar operações em paralelo, o que a torna extremamente eficiente para lidar com tarefas como renderização de imagens 2D e 3D, processamento de texturas, iluminação, sombras e reprodução de vídeos. É essa capacidade de processamento massivo simultâneo que permite, por exemplo, que jogos exibam cenários complexos em tempo real. A GPU pode existir de duas formas principais: integrada ao processador, compartilhando recursos do sistema, ou como parte de uma placa de vídeo dedicada, onde atua junto de memória própria (VRAM) e outros componentes. Em ambos os casos, sua função é receber dados da CPU, processá-los rapidamente e transformá-los nas imagens que são exibidas no monitor." },
    { title: "Memória de vídeo (VRAM)", desc: "A VRAM é um tipo de memória de alta velocidade dedicada exclusivamente ao processamento gráfico. Diferente da RAM comum, ela é otimizada para lidar com grandes volumes de dados simultaneamente, como texturas em alta resolução, buffers de imagem e modelos tridimensionais. Durante a renderização, a VRAM armazena tanto os dados de entrada (como geometria e texturas) quanto os resultados intermediários (frames em construção). Sua largura de banda (velocidade de transferência) é um fator crítico, pois influencia diretamente na capacidade da placa de lidar com resoluções mais altas e maior nível de detalhe gráfico." },
    { title: "VRM (Módulo Regulador de Tensão)", desc: "O VRM é responsável por converter a energia que vem da fonte (geralmente em tensões mais altas) em níveis muito mais baixos e estáveis, adequados para os componentes da placa. Ele utiliza uma combinação de controladores, MOSFETs, indutores e capacitores para fazer essa regulação. Um VRM de boa qualidade é essencial para manter a estabilidade do sistema, especialmente sob carga intensa, além de influenciar na eficiência energética e na vida útil da placa." },
    { title: "PCB (Placa de Circuito Impresso)", desc: "O PCB é a estrutura física que sustenta e conecta todos os componentes da placa de vídeo. Ele é composto por várias camadas de trilhas condutoras extremamente finas, responsáveis por transportar sinais elétricos e dados entre os componentes. Em placas mais avançadas, o PCB é projetado com múltiplas camadas para reduzir interferências, melhorar a distribuição de energia e garantir estabilidade em altas frequências de operação. O layout do PCB influencia diretamente no desempenho térmico e elétrico da placa." },
    { title: "Sistema de Resfriamento", desc: "As ventoinhas são responsáveis por movimentar o ar sobre o dissipador de calor, removendo o calor acumulado. Elas podem variar em tamanho, quantidade e tecnologia (como controle automático de rotação). Em placas mais avançadas, o sistema ajusta dinamicamente a velocidade das ventoinhas conforme a temperatura, equilibrando desempenho térmico e nível de ruído." },
    { title: "Interface PCI Express (PCIe)", desc: "É o canal de comunicação entre a placa de vídeo e a placa-mãe. Por meio dele, dados são enviados e recebidos entre o sistema e a placa gráfica, como instruções de renderização e transferência de frames. A largura de banda da interface (por exemplo, PCIe 3.0, 4.0 ou 5.0) influencia a velocidade dessa comunicação, embora, na prática, a maioria das placas modernas não utilize toda essa capacidade." },
    { title: "Fases de Alimentação", desc: "As fases de alimentação fazem parte do VRM e dividem o trabalho de fornecimento de energia em múltiplos canais. Em vez de uma única linha de energia suportar toda a carga, várias fases operam em conjunto, reduzindo o estresse elétrico e melhorando a estabilidade. Isso também diminui a geração de calor e permite que a placa opere em frequências mais altas com maior segurança, sendo especialmente importante em placas voltadas para alto desempenho." },
    { title: "Backplate (placa traseira)", desc: "O backplate é uma placa instalada na parte traseira do PCB. Sua função principal é estrutural, evitando que a placa entorte devido ao peso do dissipador. Em alguns casos, também auxilia na dissipação térmica, especialmente quando possui contato com áreas quentes por meio de thermal pads." },
    { title: "BIOS da placa de vídeo (VBIOS)", desc: "A VBIOS é um firmware armazenado em um chip na placa. Ela controla o comportamento inicial da placa, definindo parâmetros como frequências, voltagens e curvas de ventilação. Também permite que a placa seja reconhecida pelo sistema durante a inicialização do computador." },
    { title: "Conectores de energia (PCIe 6/8 pinos)", desc: "Esses conectores permitem que a placa receba energia diretamente da fonte de alimentação do computador. O slot PCIe da placa-mãe fornece uma quantidade limitada de energia, então placas mais potentes precisam desses cabos adicionais. Cada tipo de conector (6 ou 8 pinos) suporta uma quantidade específica de potência, e a combinação deles determina o limite energético da placa." },
    { title: "Dissipador de calor (heatsink)", desc: "O dissipador é um bloco metálico com várias aletas, projetado para aumentar a área de contato com o ar. Ele absorve o calor dos componentes principais e o distribui, permitindo que seja dissipado de forma mais eficiente. Geralmente é feito de alumínio, cobre ou uma combinação dos dois, devido à alta condutividade térmica desses materiais." },
    { title: "Heat pipes (tubos de calor)", desc: "São tubos selados que contêm um fluido interno. Quando aquecidos, esse fluido evapora e se desloca para regiões mais frias do tubo, onde condensa e libera calor. Esse ciclo permite transportar calor rapidamente da área mais quente (próxima ao chip principal) para regiões mais afastadas do dissipador, aumentando significativamente a eficiência do resfriamento." },
    { title: "Controladores de memória", desc: "São responsáveis por gerenciar o fluxo de dados entre a VRAM e o restante da placa. Eles organizam como as informações são acessadas, garantindo eficiência e evitando gargalos. Seu funcionamento impacta diretamente na largura de banda efetiva da memória." },
    { title: "Conversores digitais-analógicos (DAC)", desc: "Presentes principalmente em placas mais antigas, esses conversores transformavam sinais digitais em analógicos para monitores que utilizam conexão VGA. Hoje, com a predominância de conexões digitais, esse componente praticamente deixou de existir nas placas modernas." },
    { title: "Saídas de vídeo (HDMI, DisplayPort, DVI, VGA)", desc: "São as interfaces físicas que permitem a conexão com monitores e outros dispositivos de exibição. Cada padrão possui características próprias em termos de resolução máxima, taxa de atualização e suporte a áudio." },
    { title: "Controladores de display (display controller)", desc: "Esses controladores organizam como a imagem será enviada para os dispositivos de saída. Eles gerenciam parâmetros como resolução, sincronização, múltiplos monitores e formatos de cor, garantindo compatibilidade e qualidade de exibição." },
    { title: "Sensores térmicos e de energia", desc: "São pequenos sensores distribuídos pela placa que monitoram temperatura, consumo energético e, em alguns casos, voltagem. Essas informações são usadas para ajustar automaticamente o funcionamento da placa, evitando superaquecimento e otimizando o desempenho." },
    { title: "LEDs (iluminação)", desc: "Presentes em muitos modelos modernos, os LEDs têm função principalmente estética, permitindo iluminação personalizada. Em alguns casos, também podem indicar status da placa, como funcionamento ou presença de energia." }
  ];

  return (
    <section id="components" className="components-section">
      <div className="container">
        <span className="section-subtitle">04. Engenharia Interna</span>
        <h2 className="section-title">Anatomia do Hardware</h2>

        <div className="components-grid">
          
          {/* LADO ESQUERDO: EXPLORAÇÃO TÉCNICA */}
          <div className="hardware-explorer">
            <div className="explorer-scroll">
              {hardwareData.map((item, index) => (
                <div className="hardware-card" key={index}>
                  <div className="card-num">{String(index + 1).padStart(2, '0')}</div>
                  <div className="card-text">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lado Direito: Visualizador 3D */}
          <div className="components-visual">
            <div className="canvas-wrapper">
              <Canvas camera={{ position: [0, 0, 25], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} />
                
                <Suspense fallback={null}>
                  <GPUModel />
                  <Environment preset="city" />
                  <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} />
                </Suspense>
                
                <OrbitControls enableZoom={true} makeDefault />
              </Canvas>
              <div className="glow-overlay-3d"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}