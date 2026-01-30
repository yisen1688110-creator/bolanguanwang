import Container from "./Container";
import MeteorBackground from "./MeteorBackground";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute -bottom-52 right-0 h-[520px] w-[520px] rounded-full bg-fuchsia-600/[0.06] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_70%_45%,rgba(99,102,241,0.18),transparent_70%),radial-gradient(60%_80%_at_30%_65%,rgba(217,70,239,0.14),transparent_70%)]" />
        <MeteorBackground />
      </div>

      <Container>
        <div className="relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium tracking-wider text-emerald-400/90 uppercase">
                Pozycjonowanie strategiczne
              </span>
            </div>

            <h1 className="mt-6">
              <div className="text-2xl font-medium tracking-tight text-zinc-300 sm:text-3xl">
                Metodyczne podejście i długoterminowa wizja
              </div>
              <div className="mt-2 bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
                Budowanie synergii międzyrynkowej
              </div>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              W kontekście silnie powiązanych rynków kapitałowych i zaostrzających się regulacji, stawiamy na stabilny rozwój, zgodność z przepisami oraz bezpieczeństwo informacji jako nasze priorytety.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#gq"
                className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-soft hover:bg-indigo-400"
              >
                Poznaj GQ
              </a>
              <a
                href="#gpw"
                className="inline-flex items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Zobacz ramy współpracy
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { k: "Zgodność z przepisami", v: "Przestrzeganie wymogów regulacyjnych wielu jurysdykcji" },
                { k: "Kontrola ryzyka", v: "Wielopoziomowa kontrola ryzyka i zarządzanie wewnętrzne" },
                { k: "Współpraca międzyregionalna", v: "Synergia instytucji, procesów i metodologii" }
              ].map((it) => (
                <div key={it.k} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
                  <div className="text-sm font-semibold">{it.k}</div>
                  <div className="mt-1 text-xs leading-relaxed text-zinc-400">{it.v}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
