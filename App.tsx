import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductSection } from './components/ProductSection';
import { AiAssistant } from './components/AiAssistant';
import { Footer } from './components/Footer';
import { ProductSeries } from './types';

// Constants defined here for simplicity
const PRODUCT_DATA: ProductSeries[] = [
  {
    id: 'hydro-x',
    name: 'Hydro-X Series',
    tagline: 'Ultimate Environmental Automation.',
    description: 'The Hydro-X system is your professional-grade foundation for success. It replaces multiple controllers with centralized, plug-and-play command, allowing you to automatically manage temperature, humidity, CO2 levels, and lighting schedules.',
    features: [
      'Centralized, plug-and-play command',
      'Manage Temp, Humidity, CO2 & Lighting',
      'Achieve perfect Vapor Pressure Deficit (VPD)',
      '24/7 Remote Monitoring via App'
    ],
    imageUrl: 'https://picsum.photos/id/192/800/600', // Reference: Tech/Control panel vibe
    alignment: 'left',
    themeColor: 'trolGreen' // Using custom color key defined in index.html
  },
  {
    id: 'aqua-x',
    name: 'Aqua-X Series',
    tagline: 'Precision Irrigation. Total Control.',
    description: 'Stop watering blindly and start growing with data. This platform eliminates uncertainty by providing unparalleled precision in managing water, nutrients, and media conditions. Unlock advanced Crop Steering by automatically activating irrigation based on real-time data.',
    features: [
      'Advanced Crop Steering (Feed on Demand)',
      'Real-time medium moisture activation',
      'Instant pH, EC, and Temperature alerts',
      'Guaranteed crop protection'
    ],
    imageUrl: 'https://picsum.photos/id/445/800/600', // Reference: Water/Nature vibe
    alignment: 'right',
    themeColor: 'blue' // Tailwind default color
  },
  {
    id: 'thinkgrow',
    name: 'ThinkGrow Series',
    tagline: 'The Digital Standard for Lighting.',
    description: 'Illuminate your future of profitability with ThinkGrow horticulture lighting, powered by TrolMaster technology. Designed for massive scale, this digital platform allows surgical control over plant development and eliminates the "night risk" associated with legacy analog systems.',
    features: [
      'Surgical control over plant development',
      'Eliminates analog "night risk"',
      'Designed for massive scale',
      'Powered by TrolMaster technology'
    ],
    imageUrl: 'https://picsum.photos/id/61/800/600', // Reference: Tech/Light
    alignment: 'left',
    themeColor: 'yellow'
  },
  {
    id: 'aero-fan',
    name: 'Aero-Fan Series',
    tagline: 'Microclimate Mastery.',
    description: 'Ensure optimal plant health with Aero-Fan precision indoor airflow management. Stop compromising your plants with unpredictable airflow by using precise speed tuning to achieve the light breeze required for optimal plant respiration.',
    features: [
      'Precise speed tuning for optimal respiration',
      'Digital group control across zones',
      'Eliminate harmful microclimate pockets',
      'Quiet operation with powerful movement'
    ],
    imageUrl: 'https://picsum.photos/id/53/800/600', // Reference: Air/Wind
    alignment: 'right',
    themeColor: 'cyan'
  }
];

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-trolGreen-500 selection:text-black">
      <Navbar />
      <Hero />
      <main>
        {PRODUCT_DATA.map((product) => (
          <ProductSection key={product.id} product={product} />
        ))}
      </main>
      <AiAssistant />
      <Footer />
    </div>
  );
};

export default App;