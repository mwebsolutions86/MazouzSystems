import Link from 'next/link';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-6 flex flex-col md:flex-row justify-between items-center mix-blend-difference text-white pointer-events-auto">
      <div className="font-mono text-sm tracking-widest uppercase mb-4 md:mb-0">
        <Link href="/" className="hover:text-[#00FF8F] transition-colors">Mazouz Systems</Link>
      </div>
      <div className="flex gap-6 md:gap-8 font-mono text-xs tracking-widest uppercase">
        <Link href="/services" className="hover:text-[#00FF8F] transition-colors">Services</Link>
        <Link href="/protocole" className="hover:text-[#00FF8F] transition-colors">Protocole</Link>
        <Link href="/lab" className="hover:text-[#00FF8F] transition-colors">Lab</Link>
        <Link href="/contact" className="hover:text-[#00FF8F] transition-colors">Contact</Link>
      </div>
    </nav>
  );
}
