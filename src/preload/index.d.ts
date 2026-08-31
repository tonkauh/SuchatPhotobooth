import { ElectronAPI } from '@electron-toolkit/preload'

export interface BoothAPI {
  triggerCapture: () => Promise<string>
  triggerPrint: (compositePath: string) => Promise<void>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: BoothAPI
  }
}
