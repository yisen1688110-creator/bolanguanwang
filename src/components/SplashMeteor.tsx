import { useEffect } from "react";

type Props = {
  onDone: () => void;
  durationMs?: number;
};

export default function SplashMeteor({ onDone, durationMs = 1600 }: Props) {
  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden">
      <div className="absolute inset-0 bg-[#020617]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_60%_25%,rgba(99,102,241,0.25),transparent_70%),radial-gradient(55%_70%_at_35%_75%,rgba(14,165,233,0.14),transparent_72%)]" />

      <div className="absolute inset-0">
        <div className="meteor-splash" />
        <div className="meteor-flash" />
      </div>

      <div className="absolute left-1/2 top-[58%] -translate-x-1/2 text-center opacity-0 splash-title">
        <div className="text-sm text-zinc-300 tracking-widest">GQ INVESTMENT</div>
        <div className="mt-2 text-xs text-zinc-400">Międzynarodowy · Zgodność · Ryzyko</div>
      </div>

      <AutoClose ms={durationMs} onDone={onDone} />
    </div>
  );
}

function AutoClose({ ms, onDone }: { ms: number; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, ms);
    return () => clearTimeout(t);
  }, [ms, onDone]);

  return null;
}
