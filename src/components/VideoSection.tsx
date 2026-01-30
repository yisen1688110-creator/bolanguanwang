import Container from "./Container";

type Props = {
  id: string;
  kicker: string;
  title: string;
  videoSrc: string;
  posterSrc?: string;
};

export default function VideoSection({ id, kicker, title, videoSrc, posterSrc }: Props) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <Container>
        {/* 标题区域 */}
        <div className="text-center mb-10">
          <p className="text-xs font-medium tracking-wider text-indigo-300/90 uppercase">{kicker}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">{title}</h2>
        </div>

        {/* 视频区域 - 居中大尺寸 */}
        <div className="relative max-w-4xl mx-auto">
          {/* 背景光晕 */}
          <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-indigo-500/25 via-fuchsia-500/15 to-cyan-500/10 blur-3xl" />
          
          {/* 视频容器 */}
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-zinc-900/80 shadow-2xl">
            <video
              className="w-full aspect-video"
              src={videoSrc}
              controls
              playsInline
              preload="metadata"
              poster={posterSrc}
            />
          </div>
        </div>

        {/* 底部说明 */}
        <div className="mt-8 text-center">
          <p className="text-sm text-zinc-400 max-w-2xl mx-auto">
            Profesor Krzysztof Rybiński dzieli się swoimi spostrzeżeniami na temat rynków finansowych, day tradingu i zarządzania ryzykiem
          </p>
        </div>
      </Container>
    </section>
  );
}
