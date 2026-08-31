import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1080,
    height: 1920,
    fullscreen: true,
    kiosk: true,
    autoHideMenuBar: true,
    frame: false,
    show: false,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer based on electron-vite cli.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// ---------------------------------------------------------------------------
// IPC handlers — Photobooth
// ---------------------------------------------------------------------------

/** Simulate a camera capture. Replace with real gphoto2 / webcam logic. */
ipcMain.handle('booth:capture', async () => {
  // TODO: Replace with actual camera capture logic (e.g. gphoto2, webcam grab).
  // For now we simulate a short delay and return a placeholder path.
  await new Promise((r) => setTimeout(r, 300))
  const timestamp = Date.now()
  const fakePath = join(app.getPath('temp'), `booth_capture_${timestamp}.jpg`)
  console.log(`[booth] Captured → ${fakePath}`)
  return fakePath
})

/** Simulate printing. Replace with real printer integration. */
ipcMain.handle('booth:print', async (_event, compositePath: string) => {
  // TODO: Replace with actual print command (e.g. lp / sharp composite → printer).
  console.log(`[booth] Printing → ${compositePath}`)
  await new Promise((r) => setTimeout(r, 500))
  console.log('[booth] Print job sent.')
})

// ---------------------------------------------------------------------------
// App lifecycle
// ---------------------------------------------------------------------------

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.photobooth')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
