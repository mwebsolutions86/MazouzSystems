import { Section } from '@/components/ui/Section';
import Link from 'next/link';

export default function Contact() {
  return (
    <div className="w-full pointer-events-auto-children">
      {/* S1: Hero */}
      <Section id="hero" className="h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase mb-6 mix-blend-difference">
          Command<br/>Center
        </h1>
        <p className="font-mono text-[#00FF8F] tracking-[0.3em] uppercase text-xs md:text-sm mix-blend-difference">
          HUD Interface // Capture de Leads
        </p>
      </Section>

      {/* S2: Formulaire */}
      <Section id="form" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-3xl w-full mx-auto">
          <div className="font-mono text-[#00FF8F] mb-8 text-center">TRANSMISSION SÉCURISÉE</div>
          <form className="space-y-8">
            <div className="relative">
              <input type="text" id="name" className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-[#00FF8F] transition-colors peer" placeholder=" " required />
              <label htmlFor="name" className="absolute left-0 top-4 text-gray-500 font-mono text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#00FF8F] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#00FF8F]">IDENTIFIANT (NOM)</label>
            </div>
            <div className="relative">
              <input type="email" id="email" className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-[#00FF8F] transition-colors peer" placeholder=" " required />
              <label htmlFor="email" className="absolute left-0 top-4 text-gray-500 font-mono text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#00FF8F] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#00FF8F]">CANAL DE COMMUNICATION (EMAIL)</label>
            </div>
            <div className="relative">
              <textarea id="message" rows={4} className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white focus:outline-none focus:border-[#00FF8F] transition-colors peer resize-none" placeholder=" " required></textarea>
              <label htmlFor="message" className="absolute left-0 top-4 text-gray-500 font-mono text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#00FF8F] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-[#00FF8F]">OBJECTIF DE LA MISSION</label>
            </div>
            <button type="submit" className="w-full py-4 bg-[#00FF8F] text-black font-mono tracking-widest uppercase hover:bg-white transition-colors">
              Transmettre les Coordonnées
            </button>
          </form>
        </div>
      </Section>

      {/* S3: Coordonnées */}
      <Section id="contact-info" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">DATA // CONTACT</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Liaison Directe.</h2>
          <div className="font-mono text-xl md:text-2xl text-gray-400 space-y-4">
            <p>EMAIL: INITIATE@MAZOUZ.SYSTEMS</p>
            <p>PHONE: +33 (0) 1 00 00 00 00</p>
            <p>ENCRYPTED: PGP KEY AVAILABLE</p>
          </div>
        </div>
      </Section>

      {/* S4: Localisation */}
      <Section id="location" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">GRID // LOCALISATION</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Quartier Général.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light mb-8">
            Opérations mondiales, pilotées depuis notre hub technologique. Infrastructures scalables déployées sur tous les continents.
          </p>
          <div className="font-mono text-sm text-gray-500">LAT: 48.8566 N // LONG: 2.3522 E</div>
        </div>
      </Section>

      {/* S5: Support 24/7 */}
      <Section id="support" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">SLA // SUPPORT</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Surveillance 24/7.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Nos équipes d'ingénierie de la performance veillent sur vos systèmes jour et nuit. Intervention garantie en moins de 15 minutes en cas d'anomalie critique.
          </p>
        </div>
      </Section>

      {/* S6: Onboarding */}
      <Section id="onboarding" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">PROCESS // ONBOARDING</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Intégration Rapide.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Dès la signature, notre arsenal technologique est déployé. Audit initial en 48h, première itération de l'architecture en 7 jours. La domination marché n'attend pas.
          </p>
        </div>
      </Section>

      {/* S7: FAQ Technique */}
      <Section id="faq" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl ml-auto text-right">
          <div className="font-mono text-[#00FF8F] mb-4">DATA // FAQ</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Paramètres Techniques.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Vous avez des questions sur notre stack ? Sur la sécurité de nos infrastructures scalables ? Nos ingénieurs sont prêts à vous fournir les spécifications détaillées.
          </p>
        </div>
      </Section>

      {/* S8: Carrières */}
      <Section id="careers" className="min-h-screen flex items-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-5xl">
          <div className="font-mono text-[#00FF8F] mb-4">RECRUTEMENT // ÉLITE</div>
          <h2 className="text-4xl md:text-7xl font-bold uppercase mb-8 leading-none">Rejoindre l'Arsenal.</h2>
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed font-light">
            Nous cherchons des développeurs WebGL, des architectes Cloud et des experts en cybersécurité. Si vous respirez le code et visez l'excellence absolue, postulez.
          </p>
        </div>
      </Section>

      {/* S9: Footer */}
      <Section id="footer" className="min-h-screen flex flex-col items-center justify-center p-8 md:p-24 border-t border-white/10 bg-black/40 backdrop-blur-md text-center">
        <div className="font-mono text-sm text-gray-500 mb-8">SYSTEM STATUS: ONLINE // ALL SYSTEMS NOMINAL</div>
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-12">MAZOUZ SYSTEMS © 2026</h2>
        <div className="flex gap-8 font-mono text-xs tracking-widest uppercase text-[#00FF8F]">
          <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
          <Link href="#" className="hover:text-white transition-colors">GitHub</Link>
          <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
        </div>
      </Section>
    </div>
  );
}
