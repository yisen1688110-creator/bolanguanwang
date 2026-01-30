import Container from "./Container";

type Props = {
  id: string;
  name: string;
  role: string;
  tags: string[];
  quote: string;
  photo?: string;
};

export default function TeacherSection({
  id,
  name,
  role,
  tags,
  quote,
  photo
}: Props) {
  return (
    <section id={id} className="py-14 sm:py-18">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:[&>*:first-child]:order-2">
          {/* 右侧：照片 */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.04] shadow-soft">
              {photo ? (
                <img
                  src={photo}
                  alt={name}
                  className="h-[420px] w-full object-cover sm:h-[520px]"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-[420px] w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-fuchsia-500 sm:h-[520px]">
                  <div className="text-9xl font-bold text-white opacity-90">
                    {name.charAt(0)}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 左侧：文字内容 */}
          <div className="flex flex-col h-[520px]">
            <p className="text-xs font-medium tracking-wider text-indigo-300/90">
              {name.split(' ')[0]} · Doradca naukowy
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {name}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {role}
            </p>

            {/* 标签 */}
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 可滚动的引言/说明 */}
            <div className="mt-4 flex-1 overflow-y-auto pr-4 scrollbar-thin">
              <div className="space-y-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {quote.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className="text-justify">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
