import Container from "./Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-zinc-950/70 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-soft" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">GQ Investment</div>
              <div className="text-xs text-zinc-400">International · Compliance · Risk</div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            <a className="text-sm text-zinc-300 hover:text-white" href="#company">O firmie</a>
            <a className="text-sm text-zinc-300 hover:text-white" href="#video">Opinia profesora</a>
            <a className="text-sm text-zinc-300 hover:text-white" href="#gq">O GQ</a>
            <a className="text-sm text-zinc-300 hover:text-white" href="#gpw">Współpraca GPW</a>
            <a className="text-sm text-zinc-300 hover:text-white" href="#teacher">O mentorze</a>
          </nav>

        </div>
      </Container>
    </header>
  );
}
