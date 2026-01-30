import Container from "./Container";

type Props = {
  id: string;
  kicker: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  paragraphs: string[];
  reverse?: boolean;
};

export default function ImageTextSection({
  id,
  kicker,
  title,
  imageSrc,
  imageAlt,
  paragraphs,
  reverse
}: Props) {
  return (
    <section id={id} className="py-14 sm:py-18">
      <Container>
        <div
          className={[
            "grid items-start gap-10 lg:grid-cols-2",
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          ].join(" ")}
        >
          <div className="flex flex-col h-[480px]">
            <p className="text-xs font-medium tracking-wider text-indigo-300/90">{kicker}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>

            {/* 可滚动内容区域 */}
            <div className="mt-6 flex-1 overflow-y-auto pr-4 scrollbar-thin">
              <div className="space-y-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-wrap gap-2">
              {["Audyt zgodności", "Podział obowiązków", "Separacja informacji", "Stabilna realizacja", "Długoterminowa synergia"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.04] shadow-soft">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-[320px] w-full object-cover sm:h-[420px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
