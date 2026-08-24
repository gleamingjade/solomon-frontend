
import { NeuralNetworkOverlay } from './NeuralNetworkOverlay';

interface Shard {
  top: string;
  left: string;
  size: number;
  rotate: number;
  lightness: number;
}

const SHARDS: Shard[] = [
  { top: '-14%', left: '2%', size: 340, rotate: 8, lightness: 0.97 },
  { top: '4%', left: '48%', size: 400, rotate: -18, lightness: 0.93 },
  { top: '46%', left: '-10%', size: 360, rotate: 32, lightness: 0.95 },
  { top: '52%', left: '55%', size: 320, rotate: -6, lightness: 0.9 },
  { top: '78%', left: '18%', size: 280, rotate: 20, lightness: 0.96 },
];

function ShardMark({ shard }: { shard: Shard }) {
  return (
    <div
      className="absolute"
      style={{
        top: shard.top,
        left: shard.left,
        width: shard.size,
        height: shard.size,
        transform: `rotate(${shard.rotate}deg)`,
        clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
        background: `linear-gradient(160deg, oklch(1 0 0) 0%, oklch(${shard.lightness} 0.005 260) 100%)`,
        filter: 'drop-shadow(0 10px 24px rgba(15, 23, 42, 0.08))',
      }}
    />
  );
}

export function AuthShowcasePanel() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f3f4f6]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, #fafafa 0%, #eceef1 55%, #e4e6ea 100%)',
        }}
      />

      <div className="absolute inset-0">
        {SHARDS.map((shard, index) => (
          <ShardMark key={index} shard={shard} />
        ))}
      </div>

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #0f172a 1px, transparent 1px), linear-gradient(to bottom, #0f172a 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(15,23,42,0.06)]" />

      <NeuralNetworkOverlay />

      <div className="relative flex h-full items-center justify-center px-8">
        <div className="text-center">
          <p className="text-4xl font-bold tracking-[0.2em] text-[#0f172a]">
            SOLOMON <span className="text-[#0f172a]/60">AI</span>
          </p>
          <p className="mt-4 text-xs tracking-[0.35em] text-[#0f172a]/40 uppercase">
            Judgment, augmented
          </p>
        </div>
      </div>
    </div>
  );
}
