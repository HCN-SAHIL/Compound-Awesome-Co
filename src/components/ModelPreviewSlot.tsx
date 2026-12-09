import { Box, Compass } from 'lucide-react';

interface ModelPreviewSlotProps {
  title: string;
  dimensionsMm?: string;
}

/**
 * Phase-2 architectural boundary for interactive 3D previews.
 * Currently renders a workshop blueprint & inspection notice ("3D previews: later")
 * and can be swapped with <model-viewer> or React Three Fiber without changing callers.
 */
export function ModelPreviewSlot({ title, dimensionsMm }: ModelPreviewSlotProps) {
  return (
    <div className="border-[3px] border-dashed border-comic-ink bg-parchment-200/80 p-4 flex items-start gap-3 shadow-[4px_4px_0px_0px_#0D0F18]">
      <div className="w-10 h-10 bg-patina-600 text-white flex items-center justify-center shrink-0 border-2 border-comic-ink shadow-[2px_2px_0px_0px_#0D0F18]">
        <Box className="w-5 h-5" />
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-bold text-iron-900">
            Interactive 3D Turntable — Phase 2
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2 py-0.5 bg-brass-400 text-iron-900 border-2 border-comic-ink">
            Coming Later
          </span>
        </div>
        <p className="text-xs text-iron-800 leading-relaxed">
          360° mesh inspection for <span className="font-bold">{title}</span> is scheduled for our next workshop
          release. Until then, inspect studio bench photos{dimensionsMm ? ` (${dimensionsMm})` : ''} or message us for
          a turn-around video.
        </p>
        <p className="font-mono text-[10px] font-bold text-patina-600 flex items-center gap-1 pt-0.5">
          <Compass className="w-3 h-3" /> Architecture ready for .GLB / .STL turntable drop-in
        </p>
      </div>
    </div>
  );
}
