import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LoanCalculator from './components/LoanCalculator';
import Features from './components/Features';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 scroll-smooth">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative bg-blue-900 overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
             <img 
               src="https://picsum.photos/1920/1080?grayscale&blur=2" 
               alt="Background" 
               className="w-full h-full object-cover opacity-20"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/90 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              
              {/* Left Column: Text */}
              <div className="text-white space-y-6">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                  Tu dinero <span className="text-lime-400">rápido</span> y <span className="text-lime-400">seguro</span> con ZEFFATA
                </h1>
                <p className="text-lg md:text-xl text-blue-100 max-w-lg">
                  Sin aval, sin filas y 100% en línea. Resolvemos tus imprevistos financieros en minutos.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 bg-blue-800/50 px-4 py-2 rounded-lg border border-blue-700">
                    <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
                    <span className="text-sm font-medium">Aprobación en minutos</span>
                  </div>
                   <div className="flex items-center gap-2 bg-blue-800/50 px-4 py-2 rounded-lg border border-blue-700">
                    <span className="w-2 h-2 bg-lime-500 rounded-full"></span>
                    <span className="text-sm font-medium">Transferencia inmediata</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Calculator */}
              <div className="flex justify-center md:justify-end" id="calculator">
                <LoanCalculator />
              </div>
            </div>
          </div>
          
          {/* Wave Separator at bottom of Hero */}
          <div className="absolute bottom-0 left-0 right-0">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto text-gray-50 fill-current">
                <path fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
              </svg>
          </div>
        </section>

        {/* Features & Benefits */}
        <Features />

        {/* Extra CTA Section */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">¿Listo para solucionar tus finanzas?</h2>
            <p className="text-gray-600 mb-8 text-lg">Únete a los miles de mexicanos que ya confían en Zeffata para sus préstamos personales.</p>
            <button className="bg-lime-500 text-blue-900 text-xl font-bold px-10 py-4 rounded-full shadow-xl hover:bg-lime-400 hover:scale-105 transition-all duration-300">
              SOLICITAR MI PRÉSTAMO
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
