/**
 * Client-side local media store using browser IndexedDB (with in-memory fallback)
 * for previewing uploaded images and PDF menus inside static browser drafts.
 *
 * NOTE: Uploaded files live only in this browser until exported in the
 * Deployment Package (.zip) and committed to the GitHub repository.
 */

export type MediaFolder =
  | 'images/branding'
  | 'images/food'
  | 'images/gallery'
  | 'images/events'
  | 'images/promotions'
  | 'pdfs';

export interface StoredMediaRecord {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  targetFolder: MediaFolder;
  repoRelativePath: string;
  createdAt: string;
  blob: Blob;
}

const DB_NAME = 'spiced-spoon-local-media-v1';
const STORE_NAME = 'media-files';
const DB_VERSION = 1;

const memoryFallback = new Map<string, StoredMediaRecord>();
const objectUrlCache = new Map<string, string>();

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/svg+xml',
]);
const ALLOWED_IMAGE_EXT = /\.(jpe?g|png|webp|svg)$/i;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_PDF_BYTES = 12 * 1024 * 1024; // 12 MB

export function sanitizeFileName(rawName: string): string {
  const parts = rawName.trim().toLowerCase().split('.');
  const ext = parts.length > 1 ? `.${parts.pop()!.replace(/[^a-z0-9]/g, '')}` : '';
  const base = parts
    .join('-')
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return `${base || 'asset'}${ext}`;
}

export function validateImageFile(file: File): string | null {
  const validType = ALLOWED_IMAGE_TYPES.has(file.type) || ALLOWED_IMAGE_EXT.test(file.name);
  if (!validType) {
    return `"${file.name}" is not a supported image format. Use JPG, JPEG, PNG, WebP, or SVG.`;
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `"${file.name}" exceeds the 5 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB). Please compress it before uploading.`;
  }
  return null;
}

export function validatePdfFile(file: File): string | null {
  const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
  if (!isPdf) {
    return `"${file.name}" is not a PDF file. Please select a valid .pdf document.`;
  }
  if (file.size > MAX_PDF_BYTES) {
    return `"${file.name}" exceeds the 12 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`;
  }
  return null;
}

function openMediaDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, {keyPath: 'id'});
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveLocalMediaFile(
  file: File,
  targetFolder: MediaFolder,
): Promise<StoredMediaRecord> {
  const safeName = sanitizeFileName(file.name);
  const id = `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const uniqueName = `${id.slice(-6)}-${safeName}`;
  const repoRelativePath = `${targetFolder}/${uniqueName}`;

  const record: StoredMediaRecord = {
    id,
    fileName: uniqueName,
    mimeType: file.type || (targetFolder === 'pdfs' ? 'application/pdf' : 'image/jpeg'),
    sizeBytes: file.size,
    targetFolder,
    repoRelativePath,
    createdAt: new Date().toISOString(),
    blob: file,
  };

  memoryFallback.set(id, record);
  const url = URL.createObjectURL(file);
  objectUrlCache.set(id, url);

  const db = await openMediaDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  return record;
}

export async function getLocalMediaRecord(id: string): Promise<StoredMediaRecord | null> {
  const fromMem = memoryFallback.get(id);
  if (fromMem) return fromMem;

  const db = await openMediaDb();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => {
        const rec = (req.result as StoredMediaRecord | undefined) ?? null;
        if (rec) {
          memoryFallback.set(id, rec);
        }
        resolve(rec);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function getLocalMediaObjectUrl(id: string): Promise<string | null> {
  const cached = objectUrlCache.get(id);
  if (cached) return cached;

  const rec = await getLocalMediaRecord(id);
  if (!rec) return null;

  const url = URL.createObjectURL(rec.blob);
  objectUrlCache.set(id, url);
  return url;
}

export async function listAllLocalMediaRecords(): Promise<StoredMediaRecord[]> {
  const db = await openMediaDb();
  if (!db) {
    return Array.from(memoryFallback.values());
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const records = (req.result as StoredMediaRecord[] | undefined) ?? [];
        for (const rec of records) {
          memoryFallback.set(rec.id, rec);
        }
        resolve(records);
      };
      req.onerror = () => resolve(Array.from(memoryFallback.values()));
    } catch {
      resolve(Array.from(memoryFallback.values()));
    }
  });
}

export async function deleteLocalMediaRecord(id: string): Promise<void> {
  memoryFallback.delete(id);
  const cachedUrl = objectUrlCache.get(id);
  if (cachedUrl) {
    URL.revokeObjectURL(cachedUrl);
    objectUrlCache.delete(id);
  }

  const db = await openMediaDb();
  if (!db) return;

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function clearAllLocalMediaRecords(): Promise<void> {
  memoryFallback.clear();
  for (const url of objectUrlCache.values()) {
    URL.revokeObjectURL(url);
  }
  objectUrlCache.clear();

  const db = await openMediaDb();
  if (!db) return;

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}
