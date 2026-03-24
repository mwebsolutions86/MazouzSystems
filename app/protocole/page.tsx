import { Section } from '@/components/ui/Section';
import Link from 'next/link';

export default function Protocole() {
  return (
    <div className="w-full pointer-events-auto-children">
      {/* S1: Hero */}
      <Section id="hero" className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase mb-6 mix-blend-difference">
          The<br/>Method
        </h1>
        <p className="font-mono text-[#00FF8F] tracking-[0.3em] uppercase text-xs md:text-sm mix-blend-difference">
          Boot Sequence // Exécution Chirurgicale
        </p>
      </Section>

      {/* S2: Phase 1 */}
      <Section id="phase1" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">PHASE 01 // ANALYSE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Deep Scan.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Audit complet de votre écosystème. Identification des failles, analyse de la concurrence, et définition des vecteurs d'attaque pour une domination marché totale.
          </p>
        </div>
      </Section>

      {/* S3: Phase 2 */}
      <Section id="phase2" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">PHASE 02 // FONDATIONS</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Architecture System.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Conception des plans de l'infrastructure. Choix de la stack technologique (Next.js, Rust, WebGL) pour garantir des infrastructures scalables et résilientes.
          </p>
        </div>
      </Section>

      {/* S4: Phase 3 */}
      <Section id="phase3" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">PHASE 03 // VISION</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Prototypage Dark-Tech.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Création des maquettes interactives. Validation de l'UX/UI avec une esthétique brutaliste et des interactions physiques fluides.
          </p>
        </div>
      </Section>

      {/* S5: Phase 4 */}
      <Section id="phase4" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">PHASE 04 // FORGE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Développement Core.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Écriture du code. Implémentation des shaders GLSL, des algorithmes d'IA et de la logique métier. L'ingénierie de la performance à son paroxysme.
          </p>
        </div>
      </Section>

      {/* S6: Phase 5 */}
      <Section id="phase5" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">PHASE 05 // RÉSISTANCE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Stress Test.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Simulation de charges extrêmes, tests de pénétration, et optimisation des goulots d'étranglement. Le système doit survivre à l'apocalypse.
          </p>
        </div>
      </Section>

      {/* S7: Phase 6 */}
      <Section id="phase6" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">PHASE 06 // LANCEMENT</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Déploiement.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Mise en production via des pipelines CI/CD automatisés. Déploiement multi-régions pour une latence minimale et une disponibilité maximale.
          </p>
        </div>
      </Section>

      {/* S8: Phase 7 */}
      <Section id="phase7" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">PHASE 07 // CONTRÔLE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Monitoring Actif.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Surveillance télémétrique 24/7. Détection d'anomalies par IA, auto-scaling et maintenance prédictive pour maintenir la suprématie.
          </p>
        </div>
      </Section>

      {/* S9: CTA */}
      <Section id="cta" className="min-h-screen flex flex-col items-center justify-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md text-center">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-12">Initialiser<br/>Le Protocole</h2>
        <Link href="/lab" className="group relative px-8 py-4 bg-transparent border border-[#00FF8F] text-[#00FF8F] font-mono tracking-widest uppercase overflow-hidden transition-all hover:bg-[#00FF8F] hover:text-black">
          <span className="relative z-10">Explorer le Lab</span>
        </Link>
      </Section>
    </div>
  );
}
