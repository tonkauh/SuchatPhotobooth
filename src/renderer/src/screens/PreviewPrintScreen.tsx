import { ArrowLeft, Printer, QrCode } from 'lucide-react'
import type { FrameTemplate, FilterType } from '@renderer/machine/boothMachine'
import { filterStyle } from './CustomizeScreen'

interface Props {
  capturedImages: string[]
  selectedFrame: FrameTemplate | null
  selectedFilter: FilterType
  onPrint: () => void
  onBack: () => void
}

export default function PreviewPrintScreen({
  capturedImages,
  selectedFrame,
  selectedFilter,
  onPrint,
  onBack
}: Props): React.JSX.Element {
  return (
    <div className="flex flex-col items-center h-full w-full gap-8 px-8 py-10">
      {/* Back */}
      <button
        onClick={onBack}
        className="absolute top-8 left-8 p-3 rounded-full bg-white/10 text-white
                   active:scale-90 transition-transform cursor-pointer"
      >
        <ArrowLeft className="w-7 h-7" />
      </button>

      <h2 className="text-4xl font-bold text-white">Your Photo Strip</h2>

      {/* Composite preview strip */}
      <div
        className="flex flex-col gap-3 p-4 rounded-3xl border-2 border-white/20 bg-white/5"
        style={filterStyle(selectedFilter)}
      >
        {capturedImages.map((_img, i) => (
          <div
            key={i}
            className="relative w-64 h-44 rounded-xl bg-gradient-to-br from-white/10 to-white/5
                       border border-white/10 flex items-center justify-center overflow-hidden"
          >
            {/* In production: <img src={img} className="object-cover w-full h-full" /> */}
            <span className="text-white/40 font-mono text-sm select-none">Shot #{i + 1}</span>

            {/* Frame overlay (PNG) */}
            {selectedFrame && (
              <img
                src={selectedFrame.src}
                alt={selectedFrame.label}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            )}
          </div>
        ))}
      </div>

      {/* Info bar */}
      <div className="flex items-center gap-4 text-white/50 text-sm">
        {selectedFrame && <span>Frame: {selectedFrame.label}</span>}
        <span>Filter: {selectedFilter === 'none' ? 'Original' : selectedFilter.toUpperCase()}</span>
      </div>

      {/* QR code simulation */}
      <div className="flex flex-col items-center gap-2">
        <QrCode className="w-20 h-20 text-white/60" strokeWidth={1} />
        <p className="text-sm text-white/40">Scan to download your photos</p>
      </div>

      {/* Print */}
      <button
        onClick={onPrint}
        className="mt-auto mb-4 flex items-center gap-3 px-14 py-5 rounded-full text-xl font-semibold
                   bg-gradient-to-r from-pink-500 to-violet-600 text-white
                   shadow-lg shadow-pink-500/30 active:scale-95
                   transition-transform duration-150 cursor-pointer"
      >
        <Printer className="w-6 h-6" />
        Print
      </button>
    </div>
  )
}
