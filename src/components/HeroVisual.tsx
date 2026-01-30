export default function HeroVisual() {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-[32px] sm:h-[420px]">
      <style>{`
        /* ========= Core Motion ========= */
        @keyframes corePulse {
          0% { transform: scale(0.98); opacity: .70; }
          50% { transform: scale(1.04); opacity: 1; }
          100% { transform: scale(0.98); opacity: .70; }
        }
        @keyframes ringSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes radarSweep {
          0% { transform: rotate(0deg); opacity: .0; }
          10% { opacity: .70; }
          60% { opacity: .25; }
          100% { transform: rotate(360deg); opacity: .0; }
        }
        @keyframes scanPass {
          0% { transform: translateY(-140%); opacity: 0; }
          15% { opacity: .45; }
          50% { opacity: .22; }
          85% { opacity: .45; }
          100% { transform: translateY(140%); opacity: 0; }
        }
        @keyframes starDrift {
          0% { background-position: 0px 0px; opacity: .18; }
          50% { background-position: 180px -120px; opacity: .28; }
          100% { background-position: 360px -240px; opacity: .18; }
        }
        @keyframes hudBreathe {
          0% { opacity: .20; }
          50% { opacity: .45; }
          100% { opacity: .20; }
        }

        /* ========= Fusion Mask (Key) ========= */
        /* 让它边缘渐隐融入背景，而不是卡片硬边 */
      `}</style>

      {/* ✅ Fusion Base：不要"卡片边框"，用渐隐融入 */}
      <div
        className="absolute inset-0"
        style={{
          // 边缘渐隐：中心清晰，边缘消失进背景
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 28%, rgba(0,0,0,.40) 62%, rgba(0,0,0,.92) 100%)",
          mixBlendMode: "multiply",
        }}
      />

      {/* ✅ Ambient Glow Field：背景激活区（与背景融合） */}
      <div
        className="absolute -inset-28"
        style={{
          background:
            "radial-gradient(circle at 28% 35%, rgba(99,102,241,.85), transparent 58%)," +
            "radial-gradient(circle at 78% 78%, rgba(217,70,239,.72), transparent 60%)," +
            "radial-gradient(circle at 52% 50%, rgba(255,255,255,.16), transparent 55%)",
          filter: "blur(18px)",
          animation: "corePulse 5.8s ease-in-out infinite",
          mixBlendMode: "screen",
          opacity: 0.85,
        }}
      />

      {/* ✅ Energy Rings：能量环（科技核心） */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -inset-24 rounded-full"
          style={{
            background:
              "conic-gradient(from 180deg, rgba(99,102,241,0), rgba(99,102,241,.55), rgba(217,70,239,.50), rgba(255,255,255,.20), rgba(99,102,241,0))",
            filter: "blur(8px)",
            animation: "ringSpin 8.5s linear infinite",
            mixBlendMode: "screen",
            opacity: 0.85,
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            border: "1px solid rgba(255,255,255,.14)",
            boxShadow: "0 0 55px rgba(99,102,241,.18)",
            opacity: 0.55,
          }}
        />
      </div>

      {/* ✅ Radar Sweep：雷达扫描扇形（更科技、更明显） */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg," +
              "rgba(99,102,241,0) 0deg," +
              "rgba(99,102,241,.32) 22deg," +
              "rgba(255,255,255,.10) 38deg," +
              "rgba(99,102,241,0) 70deg)",
            animation: "radarSweep 4.2s linear infinite",
            mixBlendMode: "overlay",
            maskImage:
              "radial-gradient(circle at center, black 0%, black 62%, transparent 76%)",
            opacity: 0.60,
          }}
        />
      </div>

      {/* ✅ Tech Grid：系统网格（融合用 overlay/screen） */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.10) 1px, transparent 1px), " +
            "linear-gradient(to bottom, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          opacity: 0.22,
          mixBlendMode: "overlay",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(99,102,241,.20) 1px, transparent 1px), " +
            "linear-gradient(to bottom, rgba(217,70,239,.14) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
          opacity: 0.14,
          mixBlendMode: "screen",
        }}
      />

      {/* ✅ Stars：星尘漂移（高调但不乱，不连线不成图） */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,.36) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          animation: "starDrift 5.4s ease-in-out infinite",
          mixBlendMode: "screen",
          opacity: 0.30,
        }}
      />

      {/* ✅ Scan Pass：霓虹扫描线（更明显） */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(0deg, transparent, rgba(255,255,255,.22), rgba(99,102,241,.20), transparent)",
          animation: "scanPass 3.8s ease-in-out infinite",
          mixBlendMode: "screen",
          opacity: 0.65,
        }}
      />

      {/* ✅ Glass Blur：玻璃雾化（适中） */}
      <div className="absolute inset-0 backdrop-blur-[4px]" />

      {/* ✅ HUD Frame：结构线/角标（更科技，但不粗） */}
      <div className="absolute inset-0 pointer-events-none" style={{ animation: "hudBreathe 3.6s ease-in-out infinite" }}>
        <div className="absolute inset-10 rounded-[22px] border border-white/14" />
        <div className="absolute left-6 top-6 h-12 w-12 border-l border-t border-white/24" />
        <div className="absolute right-6 top-6 h-12 w-12 border-r border-t border-white/20" />
        <div className="absolute left-6 bottom-6 h-12 w-12 border-l border-b border-white/20" />
        <div className="absolute right-6 bottom-6 h-12 w-12 border-r border-b border-white/24" />
      </div>

      {/* ✅ Edge Glow：边缘霓虹（融合、不是卡片边框） */}
      <div
        className="absolute inset-0 rounded-[32px] pointer-events-none"
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,.12)," +
            "inset 0 0 80px rgba(99,102,241,.18)," +
            "inset 0 0 110px rgba(217,70,239,.14)",
          opacity: 0.72,
        }}
      />

      {/* Label */}
      <div className="absolute bottom-4 right-4 rounded-full border border-white/14 bg-zinc-950/45 px-3 py-1 text-[11px] text-zinc-100">
        CYBER ZONE · ACTIVE
      </div>
    </div>
  );
}
