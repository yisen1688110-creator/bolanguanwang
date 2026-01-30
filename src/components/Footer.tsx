import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-10">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-zinc-400">
            © {new Date().getFullYear()} GQ Investment. Wszelkie prawa zastrzeżone.
          </div>
          <div className="text-sm text-zinc-400">
            E-mail: support@hkgqgs.com
          </div>
          <div className="flex gap-4 text-sm">
            <a className="text-zinc-400 hover:text-white" href="#top">Na górę</a>
            <a className="text-zinc-400 hover:text-white" href="#company">Firma</a>
            <a className="text-zinc-400 hover:text-white" href="#video">Wideo</a>
            <a className="text-zinc-400 hover:text-white" href="#gq">GQ</a>
            <a className="text-zinc-400 hover:text-white" href="#gpw">GPW</a>
            <a className="text-zinc-400 hover:text-white" href="#teacher">Mentor</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
