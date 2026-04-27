import React from 'react';
import Hero from './sections/Hero';
import Timeline from './sections/Timeline'; 
import WhatIs from './sections/WhatIs';     
import Components from './sections/Components';
import HowItWorks from './sections/HowItWorks';
import Markets from './sections/Markets';
import Types from './sections/Types';
import Applications from './sections/Applications';
import Guide from './sections/Guide';
import Pricing from './sections/Pricing';
import Models from './sections/Models';
import Maintenance from './sections/Maintenance';



function App() {
  return (
    <div className="min-h-screen bg-brand-dark">
      <main>
        <Hero />
        <Timeline />
        <WhatIs />
        <HowItWorks />
        <Components />
        <Types />
        <Markets />
        <Applications />
        <Guide />
        <Models />
        <Pricing />
        <Maintenance />
      </main>
    </div>
  );
}

export default App;