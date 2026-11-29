import React, { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  AppSettings,
  BackupPayload,
  BoardMode,
  BoardPage,
  Folder,
  LessonProject,
  LessonTemplateId,
  MediaAsset,
  RecordedVideo,
  ToastItem,
} from './types/studio';
import { renderPageToDataUrl } from './export/exportBoard';
import { saveBlobSmart } from './utils/nativeSave';
import { DEFAULT_SETTINGS, StudioDB } from './storage/db';
import {
  createNewProject,
  createStarterData,
  makeId,
} from './data/templates';
import { HomeDashboard } from './components/home/HomeDashboard';

const BoardWorkspace = React.lazy(() =>
  import('./components/board/BoardWorkspace').then((m) => ({
    default: m.BoardWorkspace,
  }))
);
const SettingsModal = React.lazy(() =>
  import('./components/settings/SettingsModal').then((m) => ({
    default: m.SettingsModal,
  }))
);
const MediaLibraryModal = React.lazy(() =>
  import('./components/media/MediaLibraryModal').then((m) => ({
    default: m.MediaLibraryModal,
  }))
);
const VideosLibraryModal = React.lazy(() =>
  import('./components/recording/VideosLibraryModal').then((m) => ({
    default: m.VideosLibraryModal,
  }))
);

export default function App() {
  const [ready, setReady] = useState(false);
  const [projects, setProjects] = useState<LessonProject[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [videos, setVideos] = useState<RecordedVideo[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [startInPresentation, setStartInPresentation] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [videosOpen, setVideosOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const saveTimerRef = useRef<number | null>(null);

  const pushToast = useCallback(
    (text: string, tone: ToastItem['tone'] = 'info') => {
      const id = makeId('toast');
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3800);
    },
    []
  );

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings.theme]);

  // Online / Offline status listener
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  // Load all data from IndexedDB on boot (with fault-tolerant fallback)
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [loadedSettings, loadedFolders, loadedProjects, loadedMedia, loadedVideos] =
          await Promise.all([
            StudioDB.loadSettings(),
            StudioDB.listFolders(),
            StudioDB.listProjects(),
            StudioDB.listMedia(),
            StudioDB.listVideos(),
          ]);

        if (!alive) return;

        if (loadedProjects.length === 0 && loadedFolders.length === 0) {
          const starter = createStarterData(loadedSettings);
          for (const f of starter.folders) await StudioDB.saveFolder(f);
          for (const p of starter.projects) await StudioDB.saveProject(p);
          setFolders(starter.folders);
          setProjects(starter.projects);
        } else {
          setFolders(loadedFolders);
          setProjects(loadedProjects);
        }

        setSettings(loadedSettings);
        setMedia(loadedMedia);
        setVideos(loadedVideos);
      } catch {
        if (!alive) return;
        const starter = createStarterData(DEFAULT_SETTINGS);
        setFolders(starter.folders);
        setProjects(starter.projects);
        setSettings(DEFAULT_SETTINGS);
      } finally {
        if (alive) setReady(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // Auto-save active project to IndexedDB (throttled so tablet writing stays zero-lag)
  const handleUpdateProject = useCallback((next: LessonProject) => {
    setProjects((prev) => {
      const existing = prev.find((p) => p.id === next.id);
      const updated = prev.map((p) => (p.id === next.id ? next : p));
      if (existing && existing.updatedAt === next.updatedAt) {
        return updated;
      }
      return updated.sort((a, b) => b.updatedAt - a.updatedAt);
    });
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      StudioDB.saveProject(next).catch(() => {});
    }, 1200);
  }, []);

  const handleCreateProject = useCallback(
    async (params: {
      title: string;
      grade: string;
      subject: string;
      unit: string;
      teacher: string;
      folderId: string | null;
      template: LessonTemplateId;
      mode: BoardMode;
    }) => {
      const proj = createNewProject(params);
      await StudioDB.saveProject(proj);
      setProjects((prev) => [proj, ...prev]);
      setStartInPresentation(false);
      setActiveProjectId(proj.id);
      pushToast('تم إنشاء الدرس وحفظه محلياً', 'success');
    },
    [pushToast]
  );

  const handleCreateProjectFromPptx = useCallback(
    async (title: string, slides: BoardPage[]) => {
      const now = Date.now();
      const firstThumb = slides[0]
        ? await renderPageToDataUrl(slides[0], 480, 270).catch(() => null)
        : null;
      const proj: LessonProject = {
        id: makeId('lesson'),
        title: title || 'عرض PowerPoint مستورد',
        grade: settings.defaultGrade,
        subject: settings.defaultSubject,
        unit: 'عرض شرائح PowerPoint',
        teacher: settings.defaultTeacher,
        folderId: null,
        template: 'white',
        mode: 'pages',
        pages: slides,
        activePageIndex: 0,
        viewport: { x: 0, y: 0, zoom: 1 },
        thumbnailDataUrl: firstThumb,
        createdAt: now,
        updatedAt: now,
      };
      await StudioDB.saveProject(proj);
      setProjects((prev) => [proj, ...prev]);
      setStartInPresentation(false);
      setActiveProjectId(proj.id);
      pushToast(`تم استيراد ${slides.length} شريحة PowerPoint كدرس شرائح جاهز`, 'success');
    },
    [settings, pushToast]
  );

  const handleDuplicateProject = useCallback(
    async (id: string) => {
      const src = projects.find((p) => p.id === id);
      if (!src) return;
      const now = Date.now();
      const copy: LessonProject = {
        ...structuredClone(src),
        id: makeId('lesson'),
        title: `${src.title} (نسخة)`,
        createdAt: now,
        updatedAt: now,
      };
      await StudioDB.saveProject(copy);
      setProjects((prev) => [copy, ...prev]);
      pushToast('تم نسخ الدرس بنجاح', 'success');
    },
    [projects, pushToast]
  );

  const handleRenameProject = useCallback(
    async (id: string, nextTitle: string) => {
      const target = projects.find((p) => p.id === id);
      if (!target) return;
      const updated = { ...target, title: nextTitle, updatedAt: Date.now() };
      await StudioDB.saveProject(updated);
      setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
      pushToast('تمت إعادة تسمية الدرس', 'success');
    },
    [projects, pushToast]
  );

  const handleEditProjectMeta = useCallback(
    async (
      id: string,
      patch: {
        title: string;
        grade: string;
        subject: string;
        unit: string;
        teacher: string;
      }
    ) => {
      const target = projects.find((p) => p.id === id);
      if (!target) return;
      const updated: LessonProject = {
        ...target,
        title: patch.title.trim() || target.title,
        grade: patch.grade.trim(),
        subject: patch.subject.trim(),
        unit: patch.unit.trim(),
        teacher: patch.teacher.trim(),
        updatedAt: Date.now(),
      };
      await StudioDB.saveProject(updated);
      setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
      pushToast('تم تحديث بيانات الدرس بنجاح', 'success');
    },
    [projects, pushToast]
  );

  const handleDeleteProject = useCallback(
    async (id: string) => {
      await StudioDB.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (activeProjectId === id) setActiveProjectId(null);
      pushToast('تم حذف الدرس', 'info');
    },
    [activeProjectId, pushToast]
  );

  const handleMoveProjectFolder = useCallback(
    async (projectId: string, folderId: string | null) => {
      const target = projects.find((p) => p.id === projectId);
      if (!target) return;
      const updated = { ...target, folderId, updatedAt: Date.now() };
      await StudioDB.saveProject(updated);
      setProjects((prev) => prev.map((p) => (p.id === projectId ? updated : p)));
      pushToast('تم نقل الدرس إلى المجلد', 'success');
    },
    [projects, pushToast]
  );

  const handleCreateFolder = useCallback(async (name: string, color: string) => {
    const folder: Folder = {
      id: makeId('fld'),
      name,
      color,
      createdAt: Date.now(),
    };
    await StudioDB.saveFolder(folder);
    setFolders((prev) => [...prev, folder]);
  }, []);

  const handleDeleteFolder = useCallback(
    async (id: string) => {
      await StudioDB.deleteFolder(id);
      setFolders((prev) => prev.filter((f) => f.id !== id));
      // Detach projects cleanly
      const affected = projects.filter((p) => p.folderId === id);
      for (const p of affected) {
        await StudioDB.saveProject({ ...p, folderId: null });
      }
      setProjects((prev) =>
        prev.map((p) => (p.folderId === id ? { ...p, folderId: null } : p))
      );
    },
    [projects]
  );

  const handleSaveSettings = useCallback(
    async (next: AppSettings) => {
      setSettings(next);
      await StudioDB.saveSettings(next);
      pushToast('تم حفظ الإعدادات', 'success');
    },
    [pushToast]
  );

  const handleToggleTheme = useCallback(() => {
    const next: AppSettings = {
      ...settings,
      theme: settings.theme === 'dark' ? 'light' : 'dark',
    };
    setSettings(next);
    StudioDB.saveSettings(next).catch(() => {});
  }, [settings]);

  const handleAddMedia = useCallback(async (asset: MediaAsset) => {
    await StudioDB.saveMedia(asset);
    setMedia((prev) => [asset, ...prev]);
  }, []);

  const handleDeleteMedia = useCallback(async (id: string) => {
    await StudioDB.deleteMedia(id);
    setMedia((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const handleSaveVideo = useCallback(async (video: RecordedVideo) => {
    await StudioDB.saveVideo(video);
    setVideos((prev) => [video, ...prev]);
  }, []);

  const handleRenameVideo = useCallback(
    async (id: string, title: string) => {
      const target = videos.find((v) => v.id === id);
      if (!target) return;
      const updated = { ...target, title };
      await StudioDB.saveVideo(updated);
      setVideos((prev) => prev.map((v) => (v.id === id ? updated : v)));
    },
    [videos]
  );

  const handleDeleteVideo = useCallback(async (id: string) => {
    await StudioDB.deleteVideo(id);
    setVideos((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const handleExportBackup = useCallback(async () => {
    try {
      const payload = await StudioDB.exportBackup();
      const blob = new Blob([JSON.stringify(payload)], {
        type: 'application/json',
      });
      const dateStr = new Date().toISOString().slice(0, 10);
      await saveBlobSmart(
        blob,
        `MathBoardStudio_Backup_${dateStr}.json`,
        'application/json'
      );
      pushToast(
        `تم تصدير النسخة الاحتياطية (${payload.projects.length} درس)`,
        'success'
      );
    } catch {
      pushToast('تعذر تصدير النسخة الاحتياطية', 'error');
    }
  }, [pushToast]);

  const handleImportBackup = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const raw = JSON.parse(text) as Record<string, unknown>;
        let payload: BackupPayload;
        if (
          raw &&
          typeof raw === 'object' &&
          Array.isArray(raw.pages) &&
          typeof raw.title === 'string' &&
          !Array.isArray(raw.projects)
        ) {
          const singleProj = raw as unknown as LessonProject;
          payload = {
            version: 1,
            app: 'MathBoardStudio',
            exportedAt: Date.now(),
            projects: [
              {
                ...singleProj,
                id: singleProj.id || makeId('lesson'),
                updatedAt: Date.now(),
              },
            ],
            folders: [],
            media: [],
          };
        } else {
          payload = raw as unknown as BackupPayload;
        }
        if (
          !payload ||
          (!Array.isArray(payload.projects) &&
            !Array.isArray(payload.folders) &&
            !Array.isArray(payload.media))
        ) {
          pushToast('ملف النسخة الاحتياطية غير صالح', 'error');
          return;
        }
        const summary = await StudioDB.importBackup(payload);
        const [loadedSettings, loadedFolders, loadedProjects, loadedMedia] =
          await Promise.all([
            StudioDB.loadSettings(),
            StudioDB.listFolders(),
            StudioDB.listProjects(),
            StudioDB.listMedia(),
          ]);
        setSettings(loadedSettings);
        setFolders(loadedFolders);
        setProjects(loadedProjects);
        setMedia(loadedMedia);
        pushToast(
          `تمت الاستعادة بنجاح (${summary.projectsCount} درس، ${summary.foldersCount} مجلد)`,
          'success'
        );
      } catch {
        pushToast('فشلت استعادة الملف. تأكد من صحة ملف JSON.', 'error');
      }
    },
    [pushToast]
  );

  const handleExportProjectJson = useCallback(
    async (id: string) => {
      const target = projects.find((p) => p.id === id);
      if (!target) return;
      try {
        const blob = new Blob([JSON.stringify(target)], {
          type: 'application/json',
        });
        const safeTitle = (target.title || 'lesson').replace(/[\\/:*?"<>|]/g, '_');
        await saveBlobSmart(blob, `${safeTitle}.json`, 'application/json');
        pushToast('تم تصدير ملف الدرس (.json) بنجاح', 'success');
      } catch {
        pushToast('تعذر تصدير ملف الدرس JSON', 'error');
      }
    },
    [projects, pushToast]
  );

  const activeProject = projects.find((p) => p.id === activeProjectId) ?? null;

  if (!ready) {
    return (
      <div
        dir="rtl"
        className="h-screen w-screen flex items-center justify-center bg-[#090e1a] text-slate-200 font-display text-sm"
      >
        جاري تحميل Math Board Studio...
      </div>
    );
  }

  return (
    <>
      <Suspense
        fallback={
          <div
            dir="rtl"
            className="h-screen w-screen flex items-center justify-center bg-[#090e1a] text-slate-200 text-sm font-bold"
          >
            جاري فتح السبورة...
          </div>
        }
      >
        {activeProject ? (
          <BoardWorkspace
            project={activeProject}
            settings={settings}
            media={media}
            videosCount={videos.length}
            initialPresentation={startInPresentation}
            onUpdateProject={handleUpdateProject}
            onBackHome={() => {
              StudioDB.saveProject(activeProject).catch(() => {});
              setStartInPresentation(false);
              setActiveProjectId(null);
            }}
            onAddMedia={handleAddMedia}
            onDeleteMedia={handleDeleteMedia}
            onSaveVideo={handleSaveVideo}
            onOpenVideosLibrary={() => setVideosOpen(true)}
            onToggleTheme={handleToggleTheme}
            onCreateProjectFromPptx={handleCreateProjectFromPptx}
            onToast={pushToast}
          />
        ) : (
          <HomeDashboard
            projects={projects}
            folders={folders}
            settings={settings}
            mediaCount={media.length}
            videosCount={videos.length}
            onOpenProject={(id, present) => {
              setStartInPresentation(Boolean(present));
              setActiveProjectId(id);
            }}
            onCreateProject={handleCreateProject}
            onCreateProjectFromPptx={handleCreateProjectFromPptx}
            onDuplicateProject={handleDuplicateProject}
            onRenameProject={handleRenameProject}
            onEditProjectMeta={handleEditProjectMeta}
            onDeleteProject={handleDeleteProject}
            onMoveProjectFolder={handleMoveProjectFolder}
            onCreateFolder={handleCreateFolder}
            onDeleteFolder={handleDeleteFolder}
            onToggleTheme={handleToggleTheme}
            onOpenSettings={() => setSettingsOpen(true)}
            onOpenMediaLibrary={() => setMediaOpen(true)}
            onOpenVideosLibrary={() => setVideosOpen(true)}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onExportProjectJson={handleExportProjectJson}
            onToast={pushToast}
          />
        )}

        {settingsOpen && (
          <SettingsModal
            settings={settings}
            onSave={handleSaveSettings}
            onClose={() => setSettingsOpen(false)}
          />
        )}

        {mediaOpen && (
          <MediaLibraryModal
            media={media}
            onAddAsset={handleAddMedia}
            onDeleteAsset={handleDeleteMedia}
            onClose={() => setMediaOpen(false)}
          />
        )}

        {videosOpen && (
          <VideosLibraryModal
            videos={videos}
            onRenameVideo={handleRenameVideo}
            onDeleteVideo={handleDeleteVideo}
            onToast={pushToast}
            onClose={() => setVideosOpen(false)}
          />
        )}
      </Suspense>

      {/* Offline Indicator */}
      {!isOnline && (
        <div
          dir="rtl"
          className="fixed bottom-4 right-4 z-50 px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold shadow-lg"
        >
          وضع العمل دون إنترنت — جميع دروسك محفوظة محلياً
        </div>
      )}

      {/* Toasts */}
      {toasts.length > 0 && (
        <div
          dir="rtl"
          className="fixed top-16 left-4 z-[80] flex flex-col gap-2 pointer-events-none"
        >
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl border backdrop-blur-md ${
                t.tone === 'error'
                  ? 'bg-red-950/95 border-red-700 text-red-100'
                  : t.tone === 'success'
                  ? 'bg-emerald-950/95 border-emerald-700 text-emerald-100'
                  : 'bg-slate-900/95 border-slate-700 text-slate-100'
              }`}
            >
              {t.text}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
