import GlassCard from '@/components/GlassCard';

export default function EvolutionHome() {
  return (
    <main className="min-h-screen pt-28 pb-10">
      <section className="max-w-7xl mx-auto px-6">
        
        {/* 3D Title Section */}
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-9xl font-black perspective-text mb-4 bg-gradient-to-b from-white to-gray-600 bg-clip-text text-transparent">
            EVOLUTION
          </h2>
          <p className="text-cyan-400 font-mono tracking-[0.5em] uppercase text-sm">From Vacuum Tubes to Quantum Bits</p>
        </div>

        {/* Explanatory Note */}
        <div className="glass-morphism p-8 md:p-12 rounded-[40px] border-l-8 border-purple-600 mb-20 shadow-2xl">
          <h3 className="text-3xl font-bold mb-6 text-purple-400">The Digital Journey</h3>
          <p className="text-gray-300 leading-relaxed text-lg">
            The history of computers is a testament to human ingenuity. Starting from the <strong>Abacus</strong> (2400 BC) to Charles Babbage’s <strong>Analytical Engine</strong>, the evolution exploded in the 1940s with the <strong>ENIAC</strong>—a machine that filled entire rooms. We moved through the <strong>Transistor Revolution</strong> (1950s) to the <strong>Microprocessor</strong> (1970s), which allowed computers to fit on a desk, and eventually into our pockets.
          </p>
        </div>

        {/* Multi-image 3D Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-20">
          {['n1', 'n2', 'n3', 'n4', 'n5'].map((img, i) => (
            <div key={i} className="group relative h-80 rounded-3xl overflow-hidden border border-white/20 hover:scale-105 transition-all duration-500">
              <img src={`/${img}.jpeg`} className="w-full h-full object-cover" alt="Evolution Stage" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
              <div className="absolute bottom-4 left-4 font-black italic text-xl">ERA_0{i+1}</div>
            </div>
          ))}
        </div>

        {/* YouTube Video Section */}
        <div className="max-w-4xl mx-auto glass-morphism p-2 rounded-[32px] overflow-hidden shadow-[0_0_50px_rgba(0,192,255,0.2)]">
          <div className="aspect-video rounded-[30px] overflow-hidden">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/O5nskjZ_GoI" 
              title="History of Computer"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </main>
  );
}