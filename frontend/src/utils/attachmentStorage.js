// IndexedDB storage and client-side compression for handwritten paper answer uploads

const DB_NAME = 'ol-ready-attachments'
const DB_VERSION = 1
const STORE_NAME = 'question_attachments'

const openDB = () =>
  new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'))
      return
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'storageKey' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })

export const buildAttachmentKey = (paperId, questionId) => `${paperId}::${questionId}`

export const savePaperAttachmentsMap = async (paperId, attachmentsByQuestion) => {
  try {
    const db = await openDB()
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    store.put({
      storageKey: `paper::${paperId}`,
      paperId,
      attachmentsByQuestion,
      updatedAt: Date.now(),
    })
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve(true)
      tx.onerror = () => reject(tx.error)
    })
  } catch (error) {
    console.warn('Attachment IndexedDB save failed:', error)
    return false
  }
}

export const loadPaperAttachmentsMap = async (paperId) => {
  try {
    const db = await openDB()
    const tx = db.transaction(STORE_NAME, 'readonly')
    const store = tx.objectStore(STORE_NAME)
    const request = store.get(`paper::${paperId}`)
    return new Promise((resolve) => {
      request.onsuccess = () => resolve(request.result?.attachmentsByQuestion || {})
      request.onerror = () => resolve({})
    })
  } catch (error) {
    console.warn('Attachment IndexedDB load failed:', error)
    return {}
  }
}

export const clearPaperAttachments = async (paperId) => {
  try {
    const db = await openDB()
    const tx = db.transaction(STORE_NAME, 'readwrite')
    tx.objectStore(STORE_NAME).delete(`paper::${paperId}`)
    return new Promise((resolve) => {
      tx.oncomplete = () => resolve(true)
      tx.onerror = () => resolve(false)
    })
  } catch {
    return false
  }
}

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })

export const processAnswerFile = async (file) => {
  const isImage = file.type?.startsWith('image/')
  const baseMeta = {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name || 'answer-sheet',
    mimeType: file.type || 'application/octet-stream',
    isImage,
    createdAt: new Date().toISOString(),
  }

  if (!isImage) {
    // Allow PDFs or documents up to 5 MB directly
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('ගොනුව 5 MB ට වඩා කුඩා විය යුතුය.')
    }
    const dataUrl = await readFileAsDataUrl(file)
    return {
      ...baseMeta,
      size: file.size,
      dataUrl,
    }
  }

  // Compress large camera photos via canvas (max 1400px, JPEG 0.78)
  const rawDataUrl = await readFileAsDataUrl(file)

  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const maxDim = 1400
      let { width, height } = img
      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width)
          width = maxDim
        } else {
          width = Math.round((width * maxDim) / height)
          height = maxDim
        }
      }

      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)

      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.78)
      resolve({
        ...baseMeta,
        mimeType: 'image/jpeg',
        width,
        height,
        size: Math.round((compressedDataUrl.length * 3) / 4),
        dataUrl: compressedDataUrl,
      })
    }
    img.onerror = () => {
      resolve({
        ...baseMeta,
        size: file.size,
        dataUrl: rawDataUrl,
      })
    }
    img.src = rawDataUrl
  })
}
