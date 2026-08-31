import { useReducer, useCallback, useRef, useState, useEffect } from 'react'
import {
  BoothState,
  boothReducer,
  initialContext,
  type FrameTemplate,
  type FilterType
} from '@renderer/machine/boothMachine'
import {
  IdleScreen,
  SelectLayoutScreen,
  CountdownCaptureScreen,
  CustomizeScreen,
  PreviewPrintScreen,
  PrintingThanksScreen
} from '@renderer/screens'

export default function App(): React.JSX.Element {
  const [ctx, dispatch] = useReducer(boothReducer, initialContext)

  // ---------------------------------------------------------------------------
  // Track previous state for cross-fade transition
  // ---------------------------------------------------------------------------
  const prevStateRef = useRef<BoothState>(ctx.state)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (prevStateRef.current !== ctx.state) {
      // Fade-out → swap → fade-in
      setVisible(false)
      const id = setTimeout(() => {
        prevStateRef.current = ctx.state
        setVisible(true)
      }, 250) // matches CSS transition duration
      return (): void => clearTimeout(id)
    }
    return undefined
  }, [ctx.state])

  // ---------------------------------------------------------------------------
  // Action dispatchers (stable references via useCallback)
  // ---------------------------------------------------------------------------
  const handleStart = useCallback(() => dispatch({ type: 'START' }), [])
  const handleReset = useCallback(() => dispatch({ type: 'RESET' }), [])

  const handleSelectLayout = useCallback(
    (shotCount: number) => dispatch({ type: 'SELECT_LAYOUT', shotCount }),
    []
  )

  const handleCapturePhoto = useCallback(
    (imagePath: string) => dispatch({ type: 'CAPTURE_PHOTO', imagePath }),
    []
  )

  const handleCaptureComplete = useCallback(() => dispatch({ type: 'CAPTURE_COMPLETE' }), [])

  const handleSelectFrame = useCallback(
    (frame: FrameTemplate | null) => dispatch({ type: 'SELECT_FRAME', frame }),
    []
  )

  const handleSelectFilter = useCallback(
    (filter: FilterType) => dispatch({ type: 'SELECT_FILTER', filter }),
    []
  )

  const handleConfirmCustomize = useCallback(() => dispatch({ type: 'CONFIRM_CUSTOMIZE' }), [])

  const handlePrint = useCallback(async () => {
    dispatch({ type: 'PRINT' })
    try {
      // In production, pass the real composite path here
      await window.api.triggerPrint('composite_strip.jpg')
    } catch (err) {
      console.error('[App] print error', err)
    }
  }, [])

  const handlePrintDone = useCallback(() => dispatch({ type: 'PRINT_DONE' }), [])

  // ---------------------------------------------------------------------------
  // Screen router
  // ---------------------------------------------------------------------------
  function renderScreen(): React.JSX.Element {
    switch (ctx.state) {
      case BoothState.IDLE:
        return <IdleScreen onStart={handleStart} />

      case BoothState.SELECT_LAYOUT:
        return <SelectLayoutScreen onSelect={handleSelectLayout} onBack={handleReset} />

      case BoothState.COUNTDOWN_CAPTURE:
        return (
          <CountdownCaptureScreen
            shotCount={ctx.shotCount}
            capturedImages={ctx.capturedImages}
            onCapturePhoto={handleCapturePhoto}
            onCaptureComplete={handleCaptureComplete}
          />
        )

      case BoothState.CUSTOMIZE:
        return (
          <CustomizeScreen
            capturedImages={ctx.capturedImages}
            selectedFrame={ctx.selectedFrame}
            selectedFilter={ctx.selectedFilter}
            onSelectFrame={handleSelectFrame}
            onSelectFilter={handleSelectFilter}
            onConfirm={handleConfirmCustomize}
            onBack={handleReset}
          />
        )

      case BoothState.PREVIEW_PRINT:
        return (
          <PreviewPrintScreen
            capturedImages={ctx.capturedImages}
            selectedFrame={ctx.selectedFrame}
            selectedFilter={ctx.selectedFilter}
            onPrint={handlePrint}
            onBack={handleConfirmCustomize}
          />
        )

      case BoothState.PRINTING_THANKS:
        return <PrintingThanksScreen onDone={handlePrintDone} />

      default:
        return <IdleScreen onStart={handleStart} />
    }
  }

  return (
    <div className="relative w-screen h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden">
      {/* Cross-fade wrapper */}
      <div
        className={`absolute inset-0 transition-opacity duration-250 ease-in-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {renderScreen()}
      </div>

      {/* Dev-only state badge */}
      {import.meta.env.DEV && (
        <div className="fixed bottom-3 right-3 px-3 py-1 rounded-full bg-white/10 text-white/40 text-xs font-mono select-none">
          {ctx.state}
        </div>
      )}
    </div>
  )
}
