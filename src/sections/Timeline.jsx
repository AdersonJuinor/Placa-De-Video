import React from 'react';

export default function Timeline() {
  const timelineData = [
    { year: "1981", title: "MDA", img: "/img/MDA.png", desc: "Lançado pela IBM em 1981, o MDA foi um dos primeiros adaptadores de vídeo utilizados em computadores pessoais. Seu funcionamento era limitado à exibição monocromática em modo texto, com capacidade para 80 colunas por 25 linhas. Não possuía suporte gráfico, sendo direcionado principalmente ao ambiente corporativo e tarefas administrativas." },
    { year: "1987", title: "IBM VGA", img: "/img/IBMVGA.png", desc: "Em 1987, a IBM apresentou o padrão VGA (Video Graphics Array), considerado um marco na evolução das placas de vídeo. O VGA oferecia resolução de 640x480 pixels com suporte a 16 cores e 256 KB de memória de vídeo. Sua arquitetura tornou-se referência para o mercado, sendo adotada e adaptada por diversos fabricantes durante muitos anos." },
    { year: "1995", title: "S3 Trio", img: "/img/S3-trio.png", desc: "A linha S3 Trio destacou-se por integrar em um único chip o núcleo gráfico, o RAMDAC e o gerador de frequência. Essa inovação reduziu custos e aumentou a eficiência, tornando a série uma das mais vendidas na aceleração gráfica bidimensional (2D). Foi amplamente utilizada em computadores domésticos e corporativos da época." },
    { year: "1995", title: "NVIDIA NV1", img: "/img/nv1.png", desc: "A NV1 foi a primeira placa gráfica desenvolvida pela NVIDIA. O modelo buscava oferecer uma solução multimídia completa, incluindo recursos de áudio e conexão para controles do Sega Saturn. Apesar da proposta inovadora, o alto custo e limitações técnicas impediram grande aceitação comercial. Ainda assim, marcou o início da trajetória da NVIDIA no setor gráfico." },
    { year: "1996", title: "ATI Rage", img: "/img/ati.png", desc: "A série ATI Rage representou um importante avanço ao combinar recursos 2D, 3D e aceleração de vídeo em um mesmo produto. A segunda geração apresentou desempenho significativamente superior à primeira, consolidando a ATI como uma das principais concorrentes no mercado gráfico da década de 1990." },
    { year: "1996", title: "3DFX Voodoo 1", img: "/img/voodoo1.png", desc: "A Voodoo 1 revolucionou o mercado ao entregar desempenho 3D muito superior aos concorrentes. Contudo, não possuía processamento 2D integrado, exigindo o uso conjunto com outra placa de vídeo convencional. Seu impacto foi decisivo para popularizar jogos tridimensionais em computadores pessoais." },
    { year: "1998", title: "3DFX Voodoo 2", img: "/img/voodoo2.png", desc: "A Voodoo 2 manteve a base da geração anterior, porém adicionou uma segunda unidade de textura, permitindo maior qualidade visual e melhor desempenho. Tornou-se extremamente popular entre jogadores e consolidou a 3DFX como referência em gráficos 3D." },
    { year: "1999", title: "3DFX Voodoo 3", img: "/img/voodoo3.png", desc: "A Voodoo 3 buscou manter a liderança da empresa no mercado. Embora apresentasse elevado desempenho, possuía limitações como ausência de suporte a cores de 32 bits e texturas maiores, fatores que favoreceram concorrentes emergentes." },
    { year: "1999", title: "3DFX Voodoo 5", img: "/img/voodoo5.png", desc: "A Voodoo 5, lançada em 2000, foi o ápice da série. Com suporte para resoluções ainda mais altas e uma arquitetura avançada, a Voodoo 5 era uma potência em termos de desempenho gráfico. Infelizmente, ela chegou ao mercado em um momento em que a 3dfx já enfrentava dificuldades financeiras." },
    { year: "2000", title: "Radeon R100", img: "/img/r100.png", desc: "A Radeon R100 marcou a estreia da linha Radeon da ATI. O modelo trouxe melhorias expressivas em desempenho gráfico, aceleração 3D e suporte a APIs como Direct3D e OpenGL. Representou uma nova fase competitiva no mercado de placas de vídeo." },
    { year: "2000", title: "GeForce 2", img: "/img/geforce2.png", desc: "A série GeForce 2 ampliou a presença da NVIDIA em diferentes segmentos de mercado, oferecendo versões de entrada, intermediárias e de alto desempenho. Essa estratégia consolidou a empresa entre usuários domésticos e gamers." },
    { year: "2001", title: "GeForce 3", img: "/img/geforce3.png", desc: "A GeForce 3 foi a primeira placa compatível com DirectX 8.0, introduzindo recursos avançados de shaders programáveis. Seu lançamento representou importante salto tecnológico e fortaleceu a NVIDIA após a aquisição da 3DFX." },
    { year: "2001", title: "Radeon 8500", img: "/img/radeon8500.png", desc: "A Radeon 8500, baseada no chip R200, competiu diretamente com a GeForce 3. O modelo destacou-se pelo alto desempenho e por oferecer excelente custo-benefício em relação à concorrência." },
    { year: "2002", title: "GeForce 4", img: "/img/geforce4.png", desc: "A quarta geração GeForce apresentou duas linhas distintas: Ti, voltada ao alto desempenho, e MX, direcionada ao segmento econômico. A série aprimorou clocks, largura de banda e eficiência geral." },
    { year: "2002", title: "ATI R300", img: "/img/ati300.png", desc: "A GPU R300 foi a primeira solução de consumo totalmente compatível com DirectX 9.0. Seu lançamento representou um dos maiores avanços técnicos da ATI, elevando o padrão gráfico da indústria." },
    { year: "2004", title: "GeForce 6", img: "/img/geforce6.png", desc: "A série GeForce 6 introduziu novamente a tecnologia SLI, permitindo o uso simultâneo de duas placas idênticas para ganho de desempenho. O modelo GeForce 6600 GT tornou-se extremamente popular entre gamers." },
    { year: "2004", title: "Radeon X800 XT", img: "/img/radeonx800xt.png", desc: "A Radeon X800 XT destacou-se pelo uso de memória GDDR3 e excelente desempenho em jogos da época. Foi uma das principais concorrentes da NVIDIA no segmento premium." },
    { year: "2005", title: "Radeon X1950", img: "/img/radeon1950.png", desc: "Baseada em arquitetura mais moderna e processo de fabricação de 90 nm, a série X1950 trouxe grande evolução em shaders e processamento gráfico, competindo diretamente com modelos topo de linha da NVIDIA." },
    { year: "2006", title: "GeForce 8", img: "/img/geforce8.png", desc: "A série GeForce 8 foi pioneira no suporte ao DirectX 10 e marcou uma mudança importante na arquitetura gráfica moderna. Apesar do alto custo inicial, tornou-se referência de desempenho." },
    { year: "2007", title: "Radeon HD 2000 e HD 3000", img: "/img/radeon2000.png", desc: "Essas séries introduziram a arquitetura TeraScale da ATI/AMD, com shaders unificados e melhorias relevantes em eficiência e poder gráfico." },
    { year: "2008", title: "GeForce 9", img: "/img/geforce9.png", desc: "A linha GeForce 9 aperfeiçoou recursos multimídia, consumo energético e suporte a tecnologias como HybridPower e PureVideo HD." },
    { year: "2009", title: "GeForce GTX 200", img: "/img/geforcegtx200.png", desc: "Baseada na arquitetura Tesla, a série GTX 200 ampliou a capacidade de processamento geométrico e consolidou a linha GTX como símbolo de alto desempenho gamer." },
    { year: "2010", title: "GeForce GTX 400 e 500", img: "/img/geforcegtx400.png", desc: "Com a arquitetura Fermi, a NVIDIA introduziu suporte robusto ao DirectX 11 e OpenCL. Posteriormente, a série 500 refinou consumo energético e desempenho." },
    { year: "2011", title: "Radeon HD 7000", img: "/img/radeon7000.png", desc: "A AMD lançou a arquitetura Graphics Core Next (GCN), que modernizou sua linha de placas e ampliou competitividade frente à NVIDIA." },
    { year: "2012", title: "GeForce GTX 600", img: "/img/geforcegtx600.png", desc: "Baseada em Kepler, a série priorizou desempenho por watt, tornando as placas mais eficientes energeticamente." },
    { year: "2013", title: "GeForce GTX 700 / Radeon R9 290", img: "/img/radeonr9.png", desc: "Essas linhas representam forte competição entre NVIDIA e AMD, oferecendo elevado desempenho para jogos em alta resolução." },
    { year: "2014", title: "GeForce GTX 900", img: "/img/geforcegtx900.png", desc: "Com a arquitetura Maxwell, a NVIDIA alcançou ganhos importantes em eficiência energética e recursos gráficos." },
    { year: "2016", title: "Radeon RX 400", img: "/img/radeonrx400.png", desc: "Primeira geração com arquitetura Polaris em 14 nm, focada em excelente custo-benefício para jogos em 1080p." },
    { year: "2017", title: "GeForce GTX 1080", img: "/img/geforcegtx1080.png", desc: "Baseada em Pascal, tornou-se uma das placas mais populares entre entusiastas, combinando alto desempenho e eficiência." },
    { year: "2018", title: "GeForce RTX 2080", img: "/img/geforcertx2080.png", desc: "A série RTX 20 introduziu ray tracing em tempo real por hardware e inteligência artificial aplicada ao desempenho gráfico." },
    { year: "2019", title: "Radeon RX 5000", img: "/img/radeonrx5000.png", desc: "Com arquitetura RDNA, a AMD renovou completamente sua linha gamer, melhorando eficiência e desempenho por clock." },
    { year: "2020", title: "GeForce RTX 3090 / Radeon RX 6000", img: "/img/geforcertx3090.png", desc: "Essas séries elevaram o nível gráfico com suporte avançado a ray tracing, alta memória e desempenho para jogos em 4K." },
    { year: "2022", title: "GeForce RTX 4090 / Radeon RX 7000", img: "/img/geforcertx4090.png", desc: "Representam o estágio mais avançado das placas de vídeo, com foco em altíssimo desempenho, inteligência artificial, ray tracing e produção profissional." },
    { year: "2023", title: "Expansão do segmento intermediário das placas de vídeo", img: "/img/geforcertx4060ti.png", desc: "No ano de 2023, o mercado de placas de vídeo foi marcado pelo lançamento e consolidação de modelos voltados principalmente ao segmento intermediário, oferecendo bom equilíbrio entre desempenho e preço. Nesse período, a NVIDIA lançou as placas GeForce RTX 4060 Ti e RTX 4070, voltadas para usuários que buscavam qualidade gráfica elevada em jogos e aplicações modernas."},
    { year: "2024", title: "Aperfeiçoamento tecnológico e avanço da Inteligência Artificial", img: "/img/geforcertx4070super.png", desc: "Em 2024, o mercado de placas de vídeo foi marcado pelo lançamento de modelos atualizados, com foco em maior desempenho, eficiência energética e recursos baseados em inteligência artificial. A NVIDIA ampliou sua linha com as placas GeForce RTX 4070 Super, RTX 4070 Ti Super e RTX 4080 Super, versões aprimoradas da série RTX 40 voltadas para usuários que buscavam melhor capacidade gráfica."  },
    { year: "2025", title: "Nova geração de placas de vídeo e foco em eficiência", img: "/img/geforcertx5090.png", desc: "Em 2025, o mercado de placas de vídeo entrou em uma nova fase com o lançamento de gerações mais modernas por parte das principais fabricantes. A NVIDIA apresentou a série GeForce RTX 50, baseada na arquitetura Blackwell, com modelos como RTX 5090, RTX 5080, RTX 5070 e RTX 5050, cobrindo desde o segmento de entrada até o público entusiasta." }

  ];

  return (
    <section id="timeline" className="history-horizontal">
      <div className="container">
        <span className="section-subtitle">01. Evolução</span>
        <h2 className="section-title">Linha do Tempo da Evolução das Placas de Vídeo</h2>
        <p className='info-text'>
          A evolução das placas de vídeo foi uma parte muito importante no desenvolvimento da informática. No início, elas eram usadas apenas para mostrar textos e gráficos simples na tela do computador. No decorrer do tempo, passaram por diversas melhorias e se tornaram componentes essenciais para jogos, edição de vídeo, modelagem 3D e outras tarefas que exigem alto desempenho. Todos os avanços em processamento gráfico, memória e novas tecnologias em hardware transformaram completamente esse equipamento.
        </p>
        <div className="horizontal-scroll-container">
          <div className="timeline-track">
            {timelineData.map((item, index) => (
              <div className="timeline-card-h" key={index}>
                <div className="year-header">{item.year}</div>
                <div className="card-visual">
                  <img src={item.img} alt={item.title} />
                </div>
                <div className="card-info">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                {/* Linha conectora entre os cards */}
                <div className="connector"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}