import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// ---------------------------------------------------------------------------
// Custom APIs exposed to the renderer via window.api
// ---------------------------------------------------------------------------

const api = {
  /**
   * Ask the main process to trigger a camera capture.
   * Resolves with the file path of the saved image.
   */
  triggerCapture: (): Promise<string> => ipcRenderer.invoke('booth:capture'),

  /**
   * Ask the main process to print the final composite image.
   * @param compositePath - Absolute path to the composed image file.
   */
  triggerPrint: (compositePath: string): Promise<void> =>
    ipcRenderer.invoke('booth:print', compositePath)
}

// Expose to renderer ----------------------------------------------------------

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
