import { useEffect, useRef, useState, useCallback } from 'react'
import { Aperture } from 'lucide-react'

interface Props {
  shotCount: number
  capturedImages: string[]
  onCapturePhoto: (imagePath: string) => void
  onCaptureComplete: () => void
}

const COUNTDOWN_SECONDS = 3

export default function CountdownCaptureScreen({
  shotCount,
  capturedImages,
  onCapturePhoto,
  onCaptureComplete
}: Props): React.JSX.Element {
  const currentShot = capturedImages.length + 1
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS)
  const [flash, setFlash] = useState(false)
  const [capturing, setCapturing] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const triggerCapture = useCallback(async () => {
    setCapturing(true)
    setFlash(true)
    setTimeout(() => setFlash(false), 300)

    try {
      const imagePath = await window.api.triggerCapture()
      onCapturePhoto(imagePath)
    } catch (err) {
      console.error('[CountdownCapture] capture failed', err)
      // Still push a placeholder so the flow continues
      onCapturePhoto(`error_capture_${Date.now()}`)
    } finally {
      setCapturing(false)
    }
  }, [onCapturePhoto])

  // Countdown timer → capture → repeat or complete
  useEffect(() => {
    // All shots taken
    if (currentShot > shotCount) {
      onCaptureComplete()
      return
    }

    setCountdown(COUNTDOWN_SECONDS)

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current)
          triggerCapture()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [currentShot, shotCount, onCaptureComplete, triggerCapture])

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full gap-8">
      {/* Flash overlay */}
      <div
        className={`absolute inset-0 bg-white pointer-events-none transition-opacity duration-200 z-10 ${
          flash ? 'opacity-80' : 'opacity-0'
        }`}
      />

      {/* Shot progress */}
      <p className="text-xl text-white/60 font-medium">
        Shot {Math.min(currentShot, shotCount)} of {shotCount}
      </p>

      {/* Shot indicator dots */}
      <div className="flex gap-3">
        {Array.from({ length: shotCount }).map((_, i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full transition-colors duration-300 ${
              i < capturedImages.length
                ? 'bg-pink-500'
                : i === capturedImages.length
                  ? 'bg-white animate-pulse'
                  : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Countdown number */}
      {countdown > 0 && !capturing && currentShot <= shotCount && (
        <div className="text-[12rem] font-black text-white leading-none tabular-nums select-none">
          {countdown}
        </div>
      )}

      {/* Capturing indicator */}
      {(capturing || countdown === 0) && currentShot <= shotCount && (
        <div className="flex flex-col items-center gap-4">
          <Aperture className="w-24 h-24 text-pink-400 animate-spin" />
          <p className="text-2xl text-white font-semibold">Capturing…</p>
        </div>
      )}

      <p className="text-lg text-white/40 mt-4">Look at the camera and smile!</p>
    </div>
  )
}
