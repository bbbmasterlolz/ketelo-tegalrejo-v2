import {
  collection, doc, getDocs, getDoc, setDoc, addDoc,
  updateDoc, deleteDoc, query, orderBy
} from 'firebase/firestore';
import { db } from '../firebase';

// ===== FIRESTORE BLOB SIZE CHECK =====
// Firestore max document size is 1 MiB (1,048,576 bytes).
// We cap image blobs at 650KB to keep documents lean.
const MAX_BLOB_BYTES = 650 * 1024; // 650 KB

/**
 * Pre-check: validates that a base64 data URL doesn't exceed Firestore's
 * document size limit. Returns { ok, sizeKB, maxKB } so the caller
 * can show a meaningful error.
 */
export function checkBlobSize(base64DataUrl) {
  if (!base64DataUrl) return { ok: true, sizeKB: 0, maxKB: Math.floor(MAX_BLOB_BYTES / 1024) };

  // Calculate the byte size of the base64 string
  const base64Str = base64DataUrl.split(',')[1] || base64DataUrl;
  const byteSize = Math.ceil((base64Str.length * 3) / 4);

  return {
    ok: byteSize <= MAX_BLOB_BYTES,
    sizeKB: Math.round(byteSize / 1024),
    maxKB: Math.floor(MAX_BLOB_BYTES / 1024),
  };
}

/**
 * Convert a File object to a base64 data URL.
 * Optionally resizes the image to fit within maxWidth/maxHeight
 * while maintaining aspect ratio and targeting a quality that
 * stays under the Firestore blob limit.
 */
export function fileToBase64(file, maxWidth = 1200, maxHeight = 1200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        // Scale down if needed
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.floor(width * ratio);
          height = Math.floor(height * ratio);
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Try quality levels until we fit under the limit (WebP @ 0.8)
        let quality = 0.8;
        let dataUrl = canvas.toDataURL('image/webp', quality);
        let check = checkBlobSize(dataUrl);

        while (!check.ok && quality > 0.1) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/webp', quality);
          check = checkBlobSize(dataUrl);
        }

        if (!check.ok) {
          // Even at minimum quality it's too large, scale down further
          const scaleFactor = 0.5;
          canvas.width = Math.floor(width * scaleFactor);
          canvas.height = Math.floor(height * scaleFactor);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          dataUrl = canvas.toDataURL('image/webp', 0.6);
          check = checkBlobSize(dataUrl);

          if (!check.ok) {
            reject(new Error(`Gambar terlalu besar (${check.sizeKB}KB). Maksimal ${check.maxKB}KB.`));
            return;
          }
        }

        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Gagal memproses gambar'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
}

// ===== PROFILE =====
export async function fetchProfile() {
  try {
    const docRef = doc(db, 'siteData', 'profile');
    const snap = await getDoc(docRef);
    if (snap.exists()) return snap.data();
    return null;
  } catch (error) {
    console.warn('Gagal mengambil profil dari Firestore:', error);
    return null;
  }
}

export async function saveProfile(profileData) {
  const docRef = doc(db, 'siteData', 'profile');
  await setDoc(docRef, profileData, { merge: true });
}

// ===== GENERIC COLLECTION CRUD =====
async function fetchCollection(collectionName, orderField = null) {
  try {
    const ref = collection(db, collectionName);
    const q = orderField ? query(ref, orderBy(orderField)) : ref;
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    console.warn(`Gagal mengambil data ${collectionName}:`, error);
    return null;
  }
}

async function addToCollection(collectionName, data) {
  const ref = collection(db, collectionName);
  const docRef = await addDoc(ref, data);
  return docRef.id;
}

async function updateInCollection(collectionName, docId, data) {
  const docRef = doc(db, collectionName, docId);
  await updateDoc(docRef, data);
}

async function deleteFromCollection(collectionName, docId) {
  const docRef = doc(db, collectionName, docId);
  await deleteDoc(docRef);
}

// ===== PENGURUS =====
export const fetchPengurus = () => fetchCollection('pengurus', 'order');
export const addPengurus = (data) => addToCollection('pengurus', data);
export const updatePengurus = (id, data) => updateInCollection('pengurus', id, data);
export const deletePengurus = (id) => deleteFromCollection('pengurus', id);

// ===== GALERI =====
export const fetchGaleri = () => fetchCollection('galeri');
export const addGaleri = (data) => addToCollection('galeri', data);
export const updateGaleri = (id, data) => updateInCollection('galeri', id, data);
export const deleteGaleri = (id) => deleteFromCollection('galeri', id);

// ===== AGENDA =====
export const fetchAgenda = () => fetchCollection('agenda', 'tanggal');
export const addAgenda = (data) => addToCollection('agenda', data);
export const updateAgenda = (id, data) => updateInCollection('agenda', id, data);
export const deleteAgenda = (id) => deleteFromCollection('agenda', id);

// ===== POTENSI =====
export const fetchPotensi = () => fetchCollection('potensi');
export const addPotensi = (data) => addToCollection('potensi', data);
export const updatePotensi = (id, data) => updateInCollection('potensi', id, data);
export const deletePotensi = (id) => deleteFromCollection('potensi', id);
