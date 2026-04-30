import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Float } from '@react-three/drei';

// Componente do Modelo com tratamento de erro
function GpuModel() {
    const { scene } = useGLTF('/nvidia_geforce_rtx_3090.glb');
  
  return <primitive object={scene} scale={1.5} />;
}

export default function WhatIs() {
  return (
    <section className="whatis-screen">
      <div className="content-wrapper">
        
        <motion.div 
          className="info-panel"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="section-title">O que é uma <span className="text-green">Placa de Vídeo?</span></h1>

          <div className="scrollable-text">
            <p className="description">
              A placa de vídeo é um componente responsável pelo processamento gráfico e pela geração das imagens apresentadas no monitor. Sua finalidade é converter informações digitais em elementos visuais, possibilitando a exibição de textos, vídeos, interfaces gráficas e demais conteúdos utilizados no computador.
              Além de sua função básica de exibição, a placa de vídeo possui grande importância em atividades que demandam maior capacidade de processamento visual, como jogos eletrônicos, edição audiovisual, modelagem tridimensional e softwares técnicos. Ao executar essas tarefas, esse componente auxilia o processador central (CPU), distribuindo melhor o trabalho do sistema e contribuindo para maior desempenho.
              <br /><br />
              Existem diferentes formas de placa de vídeo. Alguns computadores utilizam soluções integradas ao processador, suficientes para tarefas simples e uso cotidiano. Outros contam com placas dedicadas, instaladas separadamente, que possuem memória própria, sistemas de refrigeração e desempenho superior para aplicações mais exigentes.
              Com a evolução da tecnologia, a placa de vídeo deixou de ser apenas um recurso complementar e passou a ocupar papel fundamental no funcionamento de computadores modernos, tanto no uso doméstico quanto em atividades profissionais.
            </p>
          </div>

          <div className="btn-group">
            <Link to="/Timeline" className="btn-sm-green">Linha do Tempo</Link>
            <Link to="/References" className="btn-sm-outline">Referências</Link>
          </div>
        </motion.div>

         {/* Lado Direito: Modelo 3D Interativo */}
        <div className="hardware-display">
          <Canvas dpr={[1, 2]} shadows camera={{ fov: 30 }} style={{ height: '400px' }}>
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
        </div>

      </div>
    </section>
  );
}