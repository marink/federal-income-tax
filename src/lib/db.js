const DB_NAME = 'FederalTaxDB';
const DB_VERSION = 1;
const STORE = 'profiles';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
  });
}

export async function listProfiles() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = e => {
      const list = e.target.result || [];
      list.sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''));
      resolve(list);
    };
    req.onerror = e => reject(e.target.error);
  });
}

export async function saveProfile(id, displayName, formData) {
  const db = await openDB();
  const record = { id, displayName, savedAt: new Date().toISOString(), data: formData };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    const req = tx.objectStore(STORE).put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = e => reject(e.target.error);
  });
}

export async function deleteProfile(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    const req = tx.objectStore(STORE).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = e => reject(e.target.error);
  });
}
