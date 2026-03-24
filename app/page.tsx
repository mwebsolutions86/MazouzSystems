import { Section } from '@/components/ui/Section';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full pointer-events-auto-children">
      {/* S1: Hero */}
      <Section id="hero" className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase mb-6 mix-blend-difference">
          Mazouz<br/>Systems
        </h1>
        <p className="font-mono text-[#00FF8F] tracking-[0.3em] uppercase text-xs md:text-sm mix-blend-difference">
          Domination Marché // Ingénierie de la Performance
        </p>
      </Section>

      {/* S2: Vision */}
      <Section id="vision" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">01 // LA VISION</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Nous Forgeons des Réalités Numériques.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Oubliez le web traditionnel. Nous concevons des armes de destruction massive pour votre concurrence. L'objectif n'est pas de participer, mais d'écraser le marché avec une supériorité technologique absolue.
          </p>
        </div>
      </Section>

      {/* S3: Expertise */}
      <Section id="expertise" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">02 // L'EXPERTISE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Ingénierie de la Performance.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Chaque milliseconde compte. Nos architectures sont conçues pour des charges extrêmes. GPGPU, WebGL, Edge Computing : nous déployons un arsenal technologique sans compromis.
          </p>
        </div>
      </Section>

      {/* S4: Chiffres/Impact */}
      <Section id="impact" className="min-h-screen flex items-center justify-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 w-full max-w-6xl text-center">
          <div>
            <div className="text-6xl md:text-8xl font-black text-[#00FF8F] mb-2">1M+</div>
            <div className="font-mono text-sm uppercase tracking-widest text-gray-500">Particules Simulées</div>
          </div>
          <div>
            <div className="text-6xl md:text-8xl font-black text-[#00FF8F] mb-2">0.1s</div>
            <div className="font-mono text-sm uppercase tracking-widest text-gray-500">Temps de Réponse</div>
          </div>
          <div>
            <div className="text-6xl md:text-8xl font-black text-[#00FF8F] mb-2">99.9%</div>
            <div className="font-mono text-sm uppercase tracking-widest text-gray-500">Uptime Garanti</div>
          </div>
        </div>
      </Section>

      {/* S5: Philosophie */}
      <Section id="philosophie" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">03 // PHILOSOPHIE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Esthétique Dark-Tech.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Le minimalisme brutaliste rencontre la haute technologie. Pas de fioritures, pas de distractions. Uniquement la performance brute et une interface qui commande le respect immédiat.
          </p>
        </div>
      </Section>

      {/* S6: Scalabilité */}
      <Section id="scalabilite" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">04 // INFRASTRUCTURE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Infrastructures Scalables.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            De 100 à 10 millions d'utilisateurs, nos systèmes s'adaptent dynamiquement. Nous construisons les fondations numériques des empires de demain.
          </p>
        </div>
      </Section>

      {/* S7: Sécurité */}
      <Section id="securite" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">05 // RÉSILIENCE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Sécurité Militaire.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Vos données sont votre actif le plus précieux. Nos protocoles de cryptage et nos architectures zero-trust garantissent une forteresse impénétrable.
          </p>
        </div>
      </Section>

      {/* S8: Cibles */}
      <Section id="cibles" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">06 // LE CERCLE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Pour l'Élite Exclusivement.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Nous ne travaillons pas avec tout le monde. Notre arsenal technologique est réservé aux visionnaires prêts à redéfinir les standards de leur industrie.
          </p>
        </div>
      </Section>

      {/* S9: CTA */}
      <Section id="cta" className="min-h-screen flex flex-col items-center justify-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md text-center">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-12">Initiate<br/>Sequence</h2>
        <Link href="/contact" className="group relative px-8 py-4 bg-transparent border border-[#00FF8F] text-[#00FF8F] font-mono tracking-widest uppercase overflow-hidden transition-all hover:bg-[#00FF8F] hover:text-black">
          <span className="relative z-10">Entrer dans le Command Center</span>
        </Link>
      </Section>
    </div>
  );
}
