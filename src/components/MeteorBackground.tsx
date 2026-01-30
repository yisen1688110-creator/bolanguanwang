export default function MeteorBackground() {
  // 流星数量：越多越"炸"，但也更耗。建议 10~16
  const meteors = Array.from({ length: 14 });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes meteor {
          0% {
            transform: translate3d(0, 0, 0) rotate(18deg);
            opacity: 0;
          }
          10% { opacity: 1; }
          100% {
            transform: translate3d(-900px, 560px, 0) rotate(18deg);
            opacity: 0;
          }
        }

        .meteor {
          position: absolute;
          width: 220px;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, rgba(255,255,255,0), rgba(99,102,241,0.85), rgba(217,70,239,0.65), rgba(255,255,255,0));
          filter: drop-shadow(0 0 10px rgba(99,102,241,0.45)) drop-shadow(0 0 18px rgba(217,70,239,0.25));
          opacity: 0;
          animation-name: meteor;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          mix-blend-mode: screen;
        }

        /* 尾巴点：让"头部"更像流星 */
        .meteor::after{
          content:'';
          position:absolute;
          right: 20px;
          top: 50%;
          width: 6px;
          height: 6px;
          transform: translateY(-50%);
          border-radius: 999px;
          background: rgba(255,255,255,0.9);
          box-shadow: 0 0 14px rgba(99,102,241,0.75);
        }

        /* 低动效模式：尊重系统设置 */
        @media (prefers-reduced-motion: reduce) {
          .meteor { animation: none !important; opacity: 0.12; }
        }
      `}</style>

      {meteors.map((_, i) => {
        // 分散起点（右上区域为主），随机延迟与时长
        const top = 6 + (i * 6) % 60;            // 6%~66%
        const left = 60 + (i * 7) % 45;          // 60%~105%（从右侧飞入）
        const delay = (i * 0.7) % 6;             // 0~6s
        const duration = 3.6 + (i % 5) * 0.6;    // 3.6~6.0s

        // 让部分流星更细、更快（层次）
        const height = i % 3 === 0 ? 1 : 2;
        const width = i % 4 === 0 ? 160 : 240;

        return (
          <span
            key={i}
            className="meteor"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              height: `${height}px`,
              width: `${width}px`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
