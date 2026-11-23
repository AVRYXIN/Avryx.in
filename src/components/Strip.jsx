import { STRIP } from '@/lib/content';

// An even number of copies keeps the CSS -50% loop seamless.
const COPIES = 8;

export default function Strip() {
  return (
    <div className="strip">
      <div className="strip-track" id="stripTrack">
        {Array.from({ length: COPIES }).flatMap((_, c) =>
          STRIP.map(label => (
            <span key={`${c}-${label}`} aria-hidden={c > 0 ? 'true' : undefined}>{label}</span>
          ))
        )}
      </div>
    </div>
  );
}
