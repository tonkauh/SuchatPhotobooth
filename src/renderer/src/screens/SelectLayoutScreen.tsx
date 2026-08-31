import { LayoutGrid, Rows3, ArrowLeft } from 'lucide-react'
import { LAYOUTS, type PhotoLayout } from '@renderer/machine/boothMachine'

interface Props {
  onSelect: (shotCount: number) => void
  onBack: () => void
}

const ICONS: Record<number, React.ReactNode> = {
  3: <Rows3 className="w-16 h-16" strokeWidth={1.4} />,
  4: <LayoutGrid className="w-16 h-16" strokeWidth={1.4} />
}

export default function SelectLayoutScreen({ onSelect, onBack }: Props): React.JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-12 px-8">
      <button
        onClick={onBack}
        className="absolute top-8 left-8 p-3 rounded-full bg-white/10 text-white
                   active:scale-90 transition-transform cursor-pointer"
      >
        <ArrowLeft className="w-7 h-7" />
      </button>

      <h2 className="text-4xl md:text-5xl font-bold text-white text-center">
        Choose Your Layout
      </h2>
      <p className="text-lg text-white/60 text-center max-w-sm">
        How many shots do you want on your strip?
      </p>

      <div className="flex gap-8">
        {LAYOUTS.map((layout: PhotoLayout) => (
          <button
            key={layout.shotCount}
            onClick={() => onSelect(layout.shotCount)}
            className="flex flex-col items-center justify-center gap-4
                       w-52 h-64 rounded-3xl border-2 border-white/20 bg-white/5
                       text-white hover:border-pink-400 hover:bg-pink-500/10
                       active:scale-95 transition-all duration-200 cursor-pointer"
          >
            {ICONS[layout.shotCount] ?? <LayoutGrid className="w-16 h-16" strokeWidth={1.4} />}
            <span className="text-2xl font-semibold">{layout.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
