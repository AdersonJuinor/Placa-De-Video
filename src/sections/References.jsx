import React from 'react';

export default function References() {
  const references = [
    { text: "CANALTECH. Qual foi a melhor placa de vídeo custo-benefício de 2023?", url: "https://canaltech.com.br/hardware/melhor-placa-de-video-custo-beneficio-2023/" },
    { text: "BITAR, Raffael. A evolução das placas de vídeo. Timetoast.", url: "https://www.timetoast.com/timelines/a-evolucao-das-placas-de-video" },
    { text: "KERBER, Diego. Guia de placa de vídeo 2023: segundo semestre. Adrenaline.", url: "https://www.adrenaline.com.br/noticias/guia-de-placa-de-video-2023-segundo-semestre/" },
    { text: "FÓRUM ADRENALINE. Preços de placa de vídeo em 2024 (Série 50).", url: "https://forum.adrenaline.com.br/threads/precos-de-placa-de-video-em-2024-com-o-lancamento-da-serie-50-da-nvidia.709755/" },
    { text: "NVIDIA. GeForce RTX Série 40 SUPER: IA e Criação.", url: "https://www.nvidia.com/pt-br/geforce/news/geforce-rtx-ces-2024-announcements/" },
    { text: "SCANSOURCE. NVIDIA RTX 50: Tudo o que você precisa saber.", url: "https://scansource.com.br/blog/nvidia-rtx-50-tudo-o-que-voce-precisa-saber-sobre-as-placas-de-video-mais-poderosas-de-2025/" },
    { text: "AVELL. Como funciona uma placa de vídeo? Blog Avell.", url: "https://avell.com.br/blog/como-funciona-uma-placa-de-video" },
    { text: "TECMUNDO. 6 dicas para escolher placa de vídeo custo-benefício.", url: "https://www.tecmundo.com.br/produto/403537-6-dicas-para-escolher-uma-placa-de-video-com-bom-custo-beneficio.htm" },
    { text: "KABUM. Guia completo: Como escolher placa de vídeo.", url: "https://blog.kabum.com.br/como-escolher-placa-de-video-guia-monte-seu-pc/" },
    { text: "LENOVO. Gráfica Integrada vs Dedicada: Qual a diferença?", url: "https://www.lenovo.com/br/pt/glossary/integrated-vs-dedicated-graphics-cards/" },
    { text: "ELITE COMPUTADORES. NVIDIA Quadro vs RTX profissional.", url: "https://www.elitecomputadores.com.br/nvidia-quadro-vs-rtx-quais-diferencas-para-uso-profissional-em-2025-veja-aqui-o-comparativo" },
    { text: "TUDOCELULAR. Melhor GPU para comprar: Guia Atualizado.", url: "https://www.tudocelular.com/windows-phone/noticias/n225511/melhor-placa-video-gpu-comprar-guia-tudocelular.html" },
    { text: "MYBEST BRASIL. Top 10 melhores placas de vídeo em 2026.", url: "https://br.my-best.com/21045" },
    { text: "CLUBE DO HARDWARE. Melhores fabricantes de GPUs atualmente.", url: "https://www.clubedohardware.com.br/forums/topic/1697937-melhores-fabricantes-de-gpus-atualmente/" },
    { text: "HOSTDIME. Melhores GPUs para IA e modelos avançados.", url: "https://www.hostdime.com.br/blog/melhores-gpus-para-ia" },
    { text: "AVELL. IA Tops: Equipamentos preparados para IA.", url: "https://avell.com.br/blog/ia-tops" },
    { text: "PC BUILDER. Qual o PC ideal para modelagem 3D?", url: "https://pcbuilder.com.br/post/qual-o-pc-ideal-para-modelagem-3d" },
    { text: "HASHTAG TREINAMENTOS. Placas de vídeo para ciência de dados.", url: "https://www.hashtagtreinamentos.com/placas-de-video-para-ciencia-de-dados" },
    { text: "NVIDIA. Data Science Solutions.", url: "https://www.nvidia.com/pt-br/deep-learning-ai/solutions/data-science/" },
    { text: "COINEXT. Mineração: Veja como funciona a GPU.", url: "https://coinext.com.br/blog/placa-de-video-mineracao" },
    { text: "RIPIO. Mineração com GPU ainda vale a pena?", url: "https://launchpad-br.ripio.com/blog/minerar-com-placa-de-video-gpu-ainda-vale-a-pena" },
    { text: "REVISTA OESTE. Por que os preços das GPUs estão subindo?", url: "https://revistaoeste.com/oestegeral/2025/05/20/por-que-os-precos-das-placas-de-video-estao-subindo-entenda-os-motivos/" },
    { text: "CLUBE DO HARDWARE. Por que a mesma GPU tem preços diferentes?", url: "https://www.clubedohardware.com.br/forums/topic/1274934-porque-a-mesma-placa-de-video-tem-pre%C3%A7os-diferentes/" },
    { text: "BEBA OVERCLOCK. Por que as placas estão caras?", url: "https://bebaoverclock.com.br/blogs/novidades/por-que-as-placas-de-video-estao-caras" },
    { text: "COMPUTERHELP. Falhas em GPUs: Dicas de manutenção.", url: "https://computerhelpinformatica.com.br/blog/placa-de-video-com-falhas-dicas-de-manutencao-e-troca/" },
    { text: "HARDMOB. Vida útil de uma placa de vídeo.", url: "https://www.hardmob.com.br/threads/786586-Vida-util-de-uma-placa-de-video" },
    { text: "RB TECHNOLOGY. Como aumentar a durabilidade da GPU.", url: "https://rbtechnology.com.br/como-aumentar-a-durabilidade-da-sua-placa-de-video/" },
    { text: "TECHTUDO. Como limpar placa de vídeo: Guia e frequência.", url: "https://www.techtudo.com.br/google/amp/guia/2023/06/como-limpar-placa-de-video-saiba-frequencia-ideal-e-tipos-de-limpeza-edinfoeletro.ghtml" },
    { text: "BLIKAI. Components & Parts Blog.", url: "https://www.blikai.com/blog" },
    { text: "TECHPOWERUP. NVIDIA VRAM Functionality.", url: "https://www.techpowerup.com/308795/nvidia-explains-geforce-rtx-40-series-vram-functionality" },
    { text: "RAYPBC. What is a PCB on a GPU?", url: "https://www.raypcb.com/gpu-pcb" },
    { text: "GLOBAL WELL PCBA. GPU PCB Structure & Function.", url: "https://www.globalwellpcba.com/gpu-pcb" },
    { text: "PCBTOK. Layers, Impedance and BGA Assembly.", url: "https://www.pcbtok.com/graphics-card-pcb-explained" },
    { text: "FAST TURN. Thermal Design Guide for PCBs.", url: "https://www.fastturnpcbs.com/blog/graphics-card-pcb-guide" },
    { text: "IMAGENS: 25 Anos de Radeon.", url: "https://www.hardware.com.br/artigos/25-anos-de-radeon-curiosidades/" },
    { text: "IMAGENS: 3dfx Voodoo Nostalgia.", url: "https://nostalgiagames.com.br/3dfx-voodoo-a-nostalgia-da-era-dourada-dos-jogos/" }
  ];

  return (
    <section id="references" className="references-section">
      <div className="container">
        <h2 className="section-title">Referências</h2>
        <p className="intro-text">Links e materiais utilizados para pesquisa e documentação.</p>
        
        <ul className="ref-list">
          {references.map((ref, index) => (
            <li key={index} className="ref-item">
              <span className="ref-number">{index + 1}</span>
              <a href={ref.url} target="_blank" rel="noopener noreferrer" className="ref-link">
                {ref.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}