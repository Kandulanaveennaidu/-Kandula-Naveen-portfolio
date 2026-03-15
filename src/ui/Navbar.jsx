const Navbar = () => (
  <header className="fixed left-0 right-0 top-0 z-30 border-b border-white/10 bg-slate-950/45 backdrop-blur-xl">
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <div className="text-lg font-semibold tracking-[0.2em] text-cyan-300">VOIP NEXUS</div>
      <ul className="hidden gap-8 text-sm text-slate-200 md:flex">
        <li>Features</li>
        <li>Infrastructure</li>
        <li>Pricing</li>
        <li>Analytics</li>
      </ul>
      <button className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">Book Demo</button>
    </nav>
  </header>
);

export default Navbar;
