import Container from "./Container";

type Props = {
  id: string;
  title: string;
  paragraphs: string[];
  highlights: Array<{ k: string; v: string }>;
};

export default function CompanyIntroSection({
  id,
  title,
  paragraphs,
  highlights
}: Props) {
  return (
    <section id={id} className="py-14 sm:py-18 bg-zinc-900/30">
      <Container>
        <div>
          {/* 标题 */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <div className="mt-3 h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
          </div>

          {/* 段落内容 */}
          <div className="space-y-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {paragraphs.map((p, idx) => (
              <p key={idx} className="text-justify">
                {p}
              </p>
            ))}
          </div>

          {/* 亮点卡片 */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 hover:bg-white/10 transition-colors"
              >
                <div className="text-sm font-semibold text-indigo-300">{item.k}</div>
                <div className="mt-2 text-xs leading-relaxed text-zinc-400">{item.v}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
