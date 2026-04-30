import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Componentes Globais
import Navbar from './components/Navbar';

// Seções/Páginas
import Markets  from "./sections/Markets";
import Pricing from "./sections/Pricing";
import WhatIs from './sections/WhatIs';
import Timeline from './sections/Timeline'; 
import HowItWorks from './sections/HowItWorks';
import Components from './sections/Components';
import Types from './sections/Types';
import Applications from './sections/Applications';
import Guide from './sections/Guide';
import Models from './sections/Models';
import Maintenance from './sections/Maintenance';
import References from './sections/References';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black">
        <Navbar />
        <main>
          <Routes>
            {/* HOME: O foco principal solicitado */}
            <Route path="/" element={
              <>
                <WhatIs />
              </>
            } />

            {/* PÁGINAS DE DETALHAMENTO */}
            <Route path="/HowItWorks" element={<HowItWorks />} />
            <Route path="/Components" element={<Components />} />
            <Route path="/Types" element={<Types />} />
            <Route path="/Application" element={<Applications />} />
            <Route path="/Guide" element={<Guide />} />
            <Route path="/Models" element={<Models />} />
            <Route path="/Maintenance" element={<Maintenance />} />
            <Route path="/Markets" element={<Markets />} />
            <Route path="/Pricing" element={<Pricing />} />
            <Route path="/Timeline" element={<Timeline />} />
            <Route path="/References" element={<References />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;