import { Section } from '@/components/ui/Section';
import Link from 'next/link';

export default function Lab() {
  return (
    <div className="w-full pointer-events-auto-children">
      {/* S1: Hero */}
      <Section id="hero" className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase mb-6 mix-blend-difference">
          The<br/>Signatures
        </h1>
        <p className="font-mono text-[#00FF8F] tracking-[0.3em] uppercase text-xs md:text-sm mix-blend-difference">
          Raymarching // Expérimentations WebGL
        </p>
      </Section>

      {/* S2: Expérience 1 */}
      <Section id="exp1" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">EXP 01 // FLUIDES</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Dynamique des Fluides.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Simulation Navier-Stokes en temps réel via WebGL. Des interactions visqueuses et des tourbillons générés par le mouvement du curseur, démontrant notre maîtrise des mathématiques appliquées.
          </p>
        </div>
      </Section>

      {/* S3: Expérience 2 */}
      <Section id="exp2" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">EXP 02 // NEURAL</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Réseaux Neuronaux Visuels.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Visualisation 3D de l'activation des couches d'un réseau de neurones convolutif. Une plongée au cœur de l'intelligence artificielle, rendue possible par notre arsenal technologique.
          </p>
        </div>
      </Section>

      {/* S4: Expérience 3 */}
      <Section id="exp3" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">EXP 03 // QUANTUM</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Quantum Computing UI.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Interface utilisateur expérimentale basée sur la superposition d'états. Une esthétique dark-tech poussée à l'extrême pour représenter l'informatique de demain.
          </p>
        </div>
      </Section>

      {/* S5: Expérience 4 */}
      <Section id="exp4" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">EXP 04 // DATA</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Blockchain Viz.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Représentation spatiale des transactions on-chain. Un graphe de nœuds interconnectés en 3D, illustrant la puissance de nos infrastructures scalables pour le Web3.
          </p>
        </div>
      </Section>

      {/* S6: Expérience 5 */}
      <Section id="exp5" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">EXP 05 // SPATIAL</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Réalité Étendue (XR).</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Prototypage d'environnements virtuels immersifs accessibles directement depuis le navigateur. La frontière entre le web et la réalité s'efface.
          </p>
        </div>
      </Section>

      {/* S7: R&D Focus */}
      <Section id="rnd" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">FOCUS // R&D</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Recherche & Développement.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            20% de notre temps est dédié à l'exploration de nouvelles frontières technologiques. C'est ici que naissent les armes qui assureront votre domination marché.
          </p>
        </div>
      </Section>

      {/* S8: Open Source */}
      <Section id="opensource" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">COMMUNAUTÉ // OPEN SOURCE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Contribution au Core.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Nous publions régulièrement nos shaders, nos algorithmes d'optimisation et nos outils internes. L'ingénierie de la performance doit profiter à l'écosystème entier.
          </p>
        </div>
      </Section>

      {/* S9: CTA */}
      <Section id="cta" className="min-h-screen flex flex-col items-center justify-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md text-center">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-12">Accéder<br/>Au Code</h2>
        <Link href="/contact" className="group relative px-8 py-4 bg-transparent border border-[#00FF8F] text-[#00FF8F] font-mono tracking-widest uppercase overflow-hidden transition-all hover:bg-[#00FF8F] hover:text-black">
          <span className="relative z-10">Contacter le Command Center</span>
        </Link>
      </Section>
    </div>
  );
}
