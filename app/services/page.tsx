import { Section } from '@/components/ui/Section';
import Link from 'next/link';

export default function Services() {
  return (
    <div className="w-full pointer-events-auto-children">
      {/* S1: Hero */}
      <Section id="hero" className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase mb-6 mix-blend-difference">
          The<br/>Arsenal
        </h1>
        <p className="font-mono text-[#00FF8F] tracking-[0.3em] uppercase text-xs md:text-sm mix-blend-difference">
          Vector Field // Scalabilité Absolue
        </p>
      </Section>

      {/* S2: Architecture Cloud */}
      <Section id="cloud" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">01 // CLOUD NATIVE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Architecture Cloud.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Déploiement sur AWS, GCP, et Vercel. Microservices, Kubernetes, Serverless. Nous construisons des backends capables d'encaisser des pics de trafic massifs sans broncher.
          </p>
        </div>
      </Section>

      {/* S3: Développement WebGL/3D */}
      <Section id="webgl" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">02 // IMMERSION</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Développement WebGL & 3D.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Shaders GLSL personnalisés, Three.js, React Three Fiber. Nous transformons les navigateurs en moteurs de rendu temps réel pour des expériences visuelles inoubliables.
          </p>
        </div>
      </Section>

      {/* S4: Intelligence Artificielle */}
      <Section id="ai" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">03 // MACHINE INTELLIGENCE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Intelligence Artificielle.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Intégration de LLMs (Gemini, OpenAI), RAG, Agents Autonomes. Nous dotons vos applications d'une cognition avancée pour automatiser et hyper-personnaliser.
          </p>
        </div>
      </Section>

      {/* S5: Applications Mobiles Hautes Performances */}
      <Section id="mobile" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">04 // UBIQUITÉ</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Applications Mobiles Hautes Performances.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            React Native, Swift, Kotlin. Des interfaces fluides à 120fps, une gestion d'état optimisée et des architectures hors-ligne robustes.
          </p>
        </div>
      </Section>

      {/* S6: Systèmes Distribués */}
      <Section id="distributed" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">05 // RÉSEAU</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Systèmes Distribués.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            WebSockets, gRPC, Redis Pub/Sub. Nous orchestrons la synchronisation temps réel à l'échelle mondiale avec une latence sub-milliseconde.
          </p>
        </div>
      </Section>

      {/* S7: Optimisation Algorithmique */}
      <Section id="algo" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">06 // MATHÉMATIQUES</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Optimisation Algorithmique.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Réduction de la complexité temporelle et spatiale. Nous réécrivons les goulots d'étranglement en Rust ou WebAssembly pour des performances natives.
          </p>
        </div>
      </Section>

      {/* S8: Cybersécurité */}
      <Section id="cyber" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">07 // PROTECTION</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Cybersécurité Offensive.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Tests de pénétration, audits de smart contracts, protection DDoS. Nous anticipons les attaques avant qu'elles ne compromettent votre empire.
          </p>
        </div>
      </Section>

      {/* S9: CTA */}
      <Section id="cta" className="min-h-screen flex flex-col items-center justify-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md text-center">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-12">Déployer<br/>L'Arsenal</h2>
        <Link href="/protocole" className="group relative px-8 py-4 bg-transparent border border-[#00FF8F] text-[#00FF8F] font-mono tracking-widest uppercase overflow-hidden transition-all hover:bg-[#00FF8F] hover:text-black">
          <span className="relative z-10">Voir le Protocole</span>
        </Link>
      </Section>
    </div>
  );
}
