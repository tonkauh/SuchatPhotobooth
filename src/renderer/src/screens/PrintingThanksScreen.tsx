import { useEffect, useState } from 'react'
import { Printer, Heart } from 'lucide-react'

interface Props {
  onDone: () => void
}

const DURATION_SECONDS = 5

export default function PrintingThanksScreen({ onDone }: Props): React.JSX.Element {
  const [remaining, setRemaining] = useState(DURATION_SECONDS)

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(id)
          onDone()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [onDone])

  const progress = ((DURATION_SECONDS - remaining) / DURATION_SECONDS) * 100

  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-10 px-8">
      <Printer className="w-24 h-24 text-pink-400 animate-bounce" strokeWidth={1.3} />

      <h2 className="text-4xl font-bold text-white text-center">Printing Your Photo…</h2>

      {/* Progress bar */}
      <div className="w-72 h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-500 transition-all duration-1000 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-lg text-white/50">Please wait while your strip prints…</p>

      <div className="flex items-center gap-2 text-white/40 mt-8">
        <Heart className="w-5 h-5 text-pink-400" />
        <span className="text-base">Thank you for visiting!</span>
      </div>
    </div>
  )
}
