import {
  AppSettings,
  BackupPayload,
  Folder,
  LessonProject,
  MediaAsset,
  RecordedVideo,
} from '../types/studio';

const DB_NAME = 'MathBoardStudioDB';
const DB_VERSION = 1;

const STORES = {
  projects: 'projects',
  folders: 'folders',
  media: 'media',
  videos: 'videos',
  settings: 'settings',
} as const;

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  defaultTeacher: 'الأستاذ محمد جمال نعمه',
  defaultSubject: 'الرياضيات - الهندسة',
  defaultGrade: 'الصف التاسع الأساسي',
  palmRejection: false,
  stylusOnly: false,
  defaultPenColor: '#0284c7',
  defaultPenWidth: 4,
  highlighterOpacity: 0.32,
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    let settled = false;
    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error('IndexedDB open timeout'));
      }
    }, 2500);

    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORES.projects)) {
          db.createObjectStore(STORES.projects, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.folders)) {
          db.createObjectStore(STORES.folders, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.media)) {
          db.createObjectStore(STORES.media, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.videos)) {
          db.createObjectStore(STORES.videos, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORES.settings)) {
          db.createObjectStore(STORES.settings, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(req.result);
        }
      };
      req.onerror = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(req.error);
        }
      };
      req.onblocked = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(new Error('IndexedDB blocked'));
        }
      };
    } catch (err) {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(err);
      }
    }
  });
}

async function getAllFromStore<T>(storeName: string): Promise<T[]> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as T[]) || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function putInStore<T>(storeName: string, item: T): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore storage write failures in restricted environments
  }
}

async function deleteFromStore(storeName: string, id: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore storage delete failures in restricted environments
  }
}

export const StudioDB = {
  // Projects
  async listProjects(): Promise<LessonProject[]> {
    const list = await getAllFromStore<LessonProject>(STORES.projects);
    return list.sort((a, b) => b.updatedAt - a.updatedAt);
  },
  async saveProject(project: LessonProject): Promise<void> {
    await putInStore(STORES.projects, project);
  },
  async deleteProject(id: string): Promise<void> {
    await deleteFromStore(STORES.projects, id);
  },

  // Folders
  async listFolders(): Promise<Folder[]> {
    const list = await getAllFromStore<Folder>(STORES.folders);
    return list.sort((a, b) => a.createdAt - b.createdAt);
  },
  async saveFolder(folder: Folder): Promise<void> {
    await putInStore(STORES.folders, folder);
  },
  async deleteFolder(id: string): Promise<void> {
    await deleteFromStore(STORES.folders, id);
  },

  // Media Library (images & PDFs)
  async listMedia(): Promise<MediaAsset[]> {
    const list = await getAllFromStore<MediaAsset>(STORES.media);
    return list.sort((a, b) => b.createdAt - a.createdAt);
  },
  async saveMedia(asset: MediaAsset): Promise<void> {
    await putInStore(STORES.media, asset);
  },
  async deleteMedia(id: string): Promise<void> {
    await deleteFromStore(STORES.media, id);
  },

  // Recorded Videos
  async listVideos(): Promise<RecordedVideo[]> {
    const list = await getAllFromStore<RecordedVideo>(STORES.videos);
    return list.sort((a, b) => b.createdAt - a.createdAt);
  },
  async saveVideo(video: RecordedVideo): Promise<void> {
    await putInStore(STORES.videos, video);
  },
  async deleteVideo(id: string): Promise<void> {
    await deleteFromStore(STORES.videos, id);
  },

  // Settings
  async loadSettings(): Promise<AppSettings> {
    try {
      const db = await openDb();
      const row = await new Promise<{ id: string; value: AppSettings } | undefined>(
        (resolve, reject) => {
          const tx = db.transaction(STORES.settings, 'readonly');
          const req = tx.objectStore(STORES.settings).get('app_settings');
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        }
      );
      return row?.value ? { ...DEFAULT_SETTINGS, ...row.value } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },
  async saveSettings(value: AppSettings): Promise<void> {
    await putInStore(STORES.settings, { id: 'app_settings', value });
  },

  // Full / Single Lesson Backup
  async exportBackup(): Promise<BackupPayload> {
    const [projects, folders, media, settings] = await Promise.all([
      this.listProjects(),
      this.listFolders(),
      this.listMedia(),
      this.loadSettings(),
    ]);
    return {
      version: 1,
      app: 'MathBoardStudio',
      exportedAt: Date.now(),
      projects,
      folders,
      media,
      settings,
    };
  },

  async importBackup(
    payload: BackupPayload
  ): Promise<{ projectsCount: number; foldersCount: number; mediaCount: number }> {
    const folders = Array.isArray(payload.folders) ? payload.folders : [];
    const projects = Array.isArray(payload.projects) ? payload.projects : [];
    const media = Array.isArray(payload.media) ? payload.media : [];

    for (const f of folders) {
      if (f && f.id && f.name) await this.saveFolder(f);
    }
    for (const p of projects) {
      if (p && p.id && Array.isArray(p.pages)) await this.saveProject(p);
    }
    for (const m of media) {
      if (m && m.id && m.dataUrl) await this.saveMedia(m);
    }
    if (payload.settings && typeof payload.settings === 'object') {
      await this.saveSettings({ ...DEFAULT_SETTINGS, ...payload.settings });
    }
    return {
      projectsCount: projects.length,
      foldersCount: folders.length,
      mediaCount: media.length,
    };
  },
};

