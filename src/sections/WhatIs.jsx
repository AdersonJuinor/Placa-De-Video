import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Float } from '@react-three/drei';

// Componente Interno para carregar o modelo 3D
function GpuModel() {
    const { scene } = useGLTF('/nvidia_geforce_rtx_3090.glb');
  
  return <primitive object={scene} scale={1.5} />;
}

export default function WhatIs() {
  return (
    <section id="what-is-cpu" className="section-padding">
      <div className="container hero-layout">
        
        {/* Lado Esquerdo: Texto */}
        <div className="hero-info scrollable-content">
          <span className="section-subtitle">02. Conceito</span>
          <h2 className="section-title">O que é uma Placa de Vídeo?</h2>
          
          <div className="info-text">
            <p>
              A placa de vídeo é um componente responsável pelo processamento gráfico e pela geração das imagens apresentadas no monitor. Sua finalidade é converter informações digitais em elementos visuais, possibilitando a exibição de textos, vídeos, interfaces gráficas e demais conteúdos utilizados no computador.
                Além de sua função básica de exibição, a placa de vídeo possui grande importância em atividades que demandam maior capacidade de processamento visual, como jogos eletrônicos, edição audiovisual, modelagem tridimensional e softwares técnicos. Ao executar essas tarefas, esse componente auxilia o processador central (CPU), distribuindo melhor o trabalho do sistema e contribuindo para maior desempenho.
                Existem diferentes formas de placa de vídeo. Alguns computadores utilizam soluções integradas ao processador, suficientes para tarefas simples e uso cotidiano. Outros contam com placas dedicadas, instaladas separadamente, que possuem memória própria, sistemas de refrigeração e desempenho superior para aplicações mais exigentes.
                Com a evolução da tecnologia, a placa de vídeo deixou de ser apenas um recurso complementar e passou a ocupar papel fundamental no funcionamento de computadores modernos, tanto no uso doméstico quanto em atividades profissionais.
            </p>
          </div>
        </div>

        {/* Lado Direito: Modelo 3D Interativo */}
        <div className="gpu-3d-container">
          <Canvas dpr={[1, 2]} shadows camera={{ fov: 45 }} style={{ height: '500px' }}>
            <color attach="background" args={['#000']} />
            <Suspense fallback={null}>
              <Stage environment="city" intensity={0.5}>
                {/* Float faz o modelo flutuar levemente */}
                <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                  <GpuModel />
                </Float>
              </Stage>
            </Suspense>
            {/* Permite que o usuário gire o modelo */}
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>
          <p className="hint-3d">Interaja com o modelo 3D</p>
        </div>

      </div>
    </section>
  );
}