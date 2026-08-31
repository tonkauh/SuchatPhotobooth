import { ArrowLeft, Check, Palette, Frame as FrameIcon } from 'lucide-react'
import { clsx } from 'clsx'
import type { FrameTemplate, FilterType } from '@renderer/machine/boothMachine'

// ---------------------------------------------------------------------------
// Demo data — swap with real PNG paths on disk
// ---------------------------------------------------------------------------

export const FRAME_OPTIONS: (FrameTemplate | null)[] = [
  null, // "no frame"
  { id: 'classic', label: 'Classic', src: '/frames/classic.png' },
  { id: 'hearts', label: 'Hearts', src: '/frames/hearts.png' },
  { id: 'retro', label: 'Retro', src: '/frames/retro.png' }
]

export const FILTER_OPTIONS: { value: FilterType; label: string }[] = [
  { value: 'none', label: 'Original' },
  { value: 'bw', label: 'B & W' },
  { value: 'vintage', label: 'Vintage' }
]

// ---------------------------------------------------------------------------
// Filter preview CSS — applied via inline style on thumbnail previews
// ---------------------------------------------------------------------------

export function filterStyle(filter: FilterType): React.CSSProperties {
  switch (filter) {
    case 'bw':
      return { filter: 'grayscale(100%)' }
    case 'vintage':
      return { filter: 'sepia(60%) contrast(90%) brightness(95%)' }
    default:
      return {}
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

interface Props {
  capturedImages: string[]
  selectedFrame: FrameTemplate | null
  selectedFilter: FilterType
  onSelectFrame: (frame: FrameTemplate | null) => void
  onSelectFilter: (filter: FilterType) => void
  onConfirm: () => void
  onBack: () => void
}

export default function CustomizeScreen({
  capturedImages,
  selectedFrame,
  selectedFilter,
  onSelectFrame,
  onSelectFilter,
  onConfirm,
  onBack
}: Props): React.JSX.Element {
  return (
    <div className="flex flex-col items-center h-full w-full gap-8 px-8 py-10 overflow-y-auto">
      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-8 left-8 p-3 rounded-full bg-white/10 text-white
                   active:scale-90 transition-transform cursor-pointer"
      >
        <ArrowLeft className="w-7 h-7" />
      </button>

      <h2 className="text-4xl font-bold text-white">Customize Your Strip</h2>

      {/* Thumbnail preview row */}
      <div className="flex gap-3 mt-2">
        {capturedImages.map((_img, i) => (
          <div
            key={i}
            className="w-28 h-28 rounded-xl bg-white/10 border border-white/20
                       flex items-center justify-center overflow-hidden"
            style={filterStyle(selectedFilter)}
          >
            {/* In production render <img src={img} /> — here show shot number */}
            <span className="text-white/60 text-sm font-mono select-none">#{i + 1}</span>
          </div>
        ))}
      </div>

      {/* ---- Frames section ---- */}
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-2 mb-3">
          <FrameIcon className="w-5 h-5 text-pink-400" />
          <h3 className="text-xl font-semibold text-white">Frame Overlay</h3>
        </div>
        <div className="flex gap-3 flex-wrap">
          {FRAME_OPTIONS.map((frame) => {
            const isActive =
              frame === null ? selectedFrame === null : selectedFrame?.id === frame.id
            return (
              <button
                key={frame?.id ?? 'none'}
                onClick={() => onSelectFrame(frame)}
                className={clsx(
                  'relative px-5 py-3 rounded-2xl text-base font-medium transition-all duration-200 cursor-pointer',
                  isActive
                    ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                )}
              >
                {frame?.label ?? 'None'}
                {isActive && <Check className="inline-block ml-2 w-4 h-4" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* ---- Filters section ---- */}
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-2 mb-3">
          <Palette className="w-5 h-5 text-violet-400" />
          <h3 className="text-xl font-semibold text-white">Photo Filter</h3>
        </div>
        <div className="flex gap-3 flex-wrap">
          {FILTER_OPTIONS.map((opt) => {
            const isActive = selectedFilter === opt.value
            return (
              <button
                key={opt.value}
                onClick={() => onSelectFilter(opt.value)}
                className={clsx(
                  'relative px-5 py-3 rounded-2xl text-base font-medium transition-all duration-200 cursor-pointer',
                  isActive
                    ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/30'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                )}
              >
                {opt.label}
                {isActive && <Check className="inline-block ml-2 w-4 h-4" />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Confirm */}
      <button
        onClick={onConfirm}
        className="mt-auto mb-4 px-14 py-5 rounded-full text-xl font-semibold
                   bg-gradient-to-r from-pink-500 to-violet-600 text-white
                   shadow-lg shadow-pink-500/30 active:scale-95
                   transition-transform duration-150 cursor-pointer"
      >
        Continue to Preview
      </button>
    </div>
  )
}
