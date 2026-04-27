import { getMeta, setMeta } from './db.js'

// Request and persist a directory handle for saving .md files
export async function pickSaveFolder() {
  if (!('showDirectoryPicker' in window)) return null
  try {
    const handle = await window.showDirectoryPicker({ mode: 'readwrite' })
    await setMeta('dirHandle', handle)
    return handle
  } catch {
    return null
  }
}

export async function getSavedFolder() {
  const handle = await getMeta('dirHandle')
  if (!handle) return null
  try {
    const perm = await handle.queryPermission({ mode: 'readwrite' })
    if (perm === 'granted') return handle
    const req = await handle.requestPermission({ mode: 'readwrite' })
    return req === 'granted' ? handle : null
  } catch {
    return null
  }
}

export async function saveMarkdownFile(dateStr, content) {
  const filename = `${dateStr}.md`

  // Try File System Access API first
  let handle = await getSavedFolder()
  if (!handle) {
    handle = await pickSaveFolder()
  }

  if (handle) {
    try {
      const fileHandle = await handle.getFileHandle(filename, { create: true })
      const writable = await fileHandle.createWritable()
      await writable.write(content)
      await writable.close()
      return { method: 'folder', filename }
    } catch (e) {
      console.error('Folder write failed, falling back to download', e)
    }
  }

  // Fallback: trigger browser download
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
  return { method: 'download', filename }
}
