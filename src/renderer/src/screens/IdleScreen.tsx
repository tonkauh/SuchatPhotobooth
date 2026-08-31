import { Camera } from 'lucide-react'

interface Props {
  onStart: () => void
}

export default function IdleScreen({ onStart }: Props): React.JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-10 px-8">
      {/* Pulsing camera icon */}
      <div className="animate-pulse">
        <Camera className="w-32 h-32 text-white/80" strokeWidth={1.2} />
      </div>

      <h1 className="text-5xl md:text-6xl font-bold text-white text-center leading-tight">
        Welcome to the
        <br />
        <span className="bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent">
          Photobooth
        </span>
      </h1>

      <p className="text-xl text-white/60 text-center max-w-md">
        Strike a pose, pick a style, and take home your custom photo strip!
      </p>

      <button
        onClick={onStart}
        className="mt-6 px-16 py-6 rounded-full text-2xl font-semibold
                   bg-gradient-to-r from-pink-500 to-violet-600 text-white
                   shadow-lg shadow-pink-500/30 active:scale-95
                   transition-transform duration-150 cursor-pointer
                   hover:shadow-xl hover:shadow-pink-500/40"
      >
        Tap to Start
      </button>
    </div>
  )
}
