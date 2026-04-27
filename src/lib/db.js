import { openDB } from 'idb'

const DB_NAME = 'dailylog'
const DB_VERSION = 1

async function getDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('entries')) {
        const store = db.createObjectStore('entries', { keyPath: 'id' })
        store.createIndex('date', 'date', { unique: true })
      }
      if (!db.objectStoreNames.contains('meta')) {
        db.createObjectStore('meta', { keyPath: 'key' })
      }
    },
  })
}

export async function saveEntry(entry) {
  const db = await getDB()
  await db.put('entries', entry)
}

export async function getEntry(dateStr) {
  const db = await getDB()
  return db.getFromIndex('entries', 'date', dateStr)
}

export async function getAllEntries() {
  const db = await getDB()
  return db.getAll('entries')
}

export async function getEntriesForMonth(year, month) {
  const db = await getDB()
  const all = await db.getAll('entries')
  return all.filter(e => {
    const d = new Date(e.date)
    return d.getFullYear() === year && d.getMonth() === month
  })
}

export async function getMeta(key) {
  const db = await getDB()
  const row = await db.get('meta', key)
  return row ? row.value : null
}

export async function setMeta(key, value) {
  const db = await getDB()
  await db.put('meta', { key, value })
}
