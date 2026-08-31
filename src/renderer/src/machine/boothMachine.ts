// ---------------------------------------------------------------------------
// Photobooth State Machine
// ---------------------------------------------------------------------------
// A pure useReducer-based state machine that governs the entire photobooth
// flow: IDLE → SELECT_LAYOUT → COUNTDOWN_CAPTURE → CUSTOMIZE →
// PREVIEW_PRINT → PRINTING_THANKS → (auto) IDLE.
// ---------------------------------------------------------------------------

/** Every screen the kiosk can show. */
export enum BoothState {
  IDLE = 'IDLE',
  SELECT_LAYOUT = 'SELECT_LAYOUT',
  COUNTDOWN_CAPTURE = 'COUNTDOWN_CAPTURE',
  CUSTOMIZE = 'CUSTOMIZE',
  PREVIEW_PRINT = 'PREVIEW_PRINT',
  PRINTING_THANKS = 'PRINTING_THANKS'
}

/** Layout choices offered to the user. */
export type PhotoLayout = { label: string; shotCount: number }

export const LAYOUTS: PhotoLayout[] = [
  { label: '3-Shot Strip', shotCount: 3 },
  { label: '4-Shot Strip', shotCount: 4 }
]

/** Available frame templates. */
export interface FrameTemplate {
  id: string
  label: string
  /** Path to a PNG overlay (renderer-relative or absolute). */
  src: string
}

/** Filters the user can toggle. */
export type FilterType = 'none' | 'bw' | 'vintage'

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

export type BoothAction =
  | { type: 'START' }
  | { type: 'SELECT_LAYOUT'; shotCount: number }
  | { type: 'CAPTURE_PHOTO'; imagePath: string }
  | { type: 'CAPTURE_COMPLETE' }
  | { type: 'SELECT_FRAME'; frame: FrameTemplate | null }
  | { type: 'SELECT_FILTER'; filter: FilterType }
  | { type: 'CONFIRM_CUSTOMIZE' }
  | { type: 'PRINT' }
  | { type: 'PRINT_DONE' }
  | { type: 'RESET' }

// ---------------------------------------------------------------------------
// Context — the data that travels with the state
// ---------------------------------------------------------------------------

export interface BoothContext {
  state: BoothState
  /** How many photos to take in the strip. */
  shotCount: number
  /** Paths of captured images so far. */
  capturedImages: string[]
  /** Chosen frame overlay (null = no frame). */
  selectedFrame: FrameTemplate | null
  /** Chosen filter. */
  selectedFilter: FilterType
}

// ---------------------------------------------------------------------------
// Initial context
// ---------------------------------------------------------------------------

export const initialContext: BoothContext = {
  state: BoothState.IDLE,
  shotCount: 0,
  capturedImages: [],
  selectedFrame: null,
  selectedFilter: 'none'
}

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------

export function boothReducer(ctx: BoothContext, action: BoothAction): BoothContext {
  switch (action.type) {
    // IDLE → SELECT_LAYOUT
    case 'START':
      if (ctx.state !== BoothState.IDLE) return ctx
      return { ...initialContext, state: BoothState.SELECT_LAYOUT }

    // SELECT_LAYOUT → COUNTDOWN_CAPTURE
    case 'SELECT_LAYOUT':
      if (ctx.state !== BoothState.SELECT_LAYOUT) return ctx
      return {
        ...ctx,
        state: BoothState.COUNTDOWN_CAPTURE,
        shotCount: action.shotCount,
        capturedImages: []
      }

    // Append a captured image path during countdown/capture
    case 'CAPTURE_PHOTO':
      if (ctx.state !== BoothState.COUNTDOWN_CAPTURE) return ctx
      return {
        ...ctx,
        capturedImages: [...ctx.capturedImages, action.imagePath]
      }

    // All shots taken → CUSTOMIZE
    case 'CAPTURE_COMPLETE':
      if (ctx.state !== BoothState.COUNTDOWN_CAPTURE) return ctx
      return { ...ctx, state: BoothState.CUSTOMIZE }

    // Frame selection during CUSTOMIZE
    case 'SELECT_FRAME':
      if (ctx.state !== BoothState.CUSTOMIZE) return ctx
      return { ...ctx, selectedFrame: action.frame }

    // Filter selection during CUSTOMIZE
    case 'SELECT_FILTER':
      if (ctx.state !== BoothState.CUSTOMIZE) return ctx
      return { ...ctx, selectedFilter: action.filter }

    // CUSTOMIZE → PREVIEW_PRINT
    case 'CONFIRM_CUSTOMIZE':
      if (ctx.state !== BoothState.CUSTOMIZE) return ctx
      return { ...ctx, state: BoothState.PREVIEW_PRINT }

    // PREVIEW_PRINT → PRINTING_THANKS
    case 'PRINT':
      if (ctx.state !== BoothState.PREVIEW_PRINT) return ctx
      return { ...ctx, state: BoothState.PRINTING_THANKS }

    // PRINTING_THANKS → IDLE (auto-reset after timer)
    case 'PRINT_DONE':
      if (ctx.state !== BoothState.PRINTING_THANKS) return ctx
      return { ...initialContext }

    // Emergency reset from any state
    case 'RESET':
      return { ...initialContext }

    default:
      return ctx
  }
}
