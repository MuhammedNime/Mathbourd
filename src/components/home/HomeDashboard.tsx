import React, { Suspense, useMemo, useRef, useState } from 'react';
import {
  Plus,
  Play,
  Folder as FolderIcon,
  FolderPlus,
  Search,
  LayoutGrid,
  List,
  Copy,
  Trash2,
  Pencil,
  FolderInput,
  Settings,
  Sun,
  Moon,
  Image as ImageIcon,
  Film,
  X,
  Check,
  BookOpen,
  PanelRightOpen,
  PanelRightClose,
  Presentation,
  FileDown,
  Grid,
  Compass,
  Sigma,
  Triangle,
  FileCheck2,
  PenTool,
  Square,
  Layers,
  AlignJustify,
  Download,
  Upload,
  Share2,
} from 'lucide-react';
import {
  AppSettings,
  BoardMode,
  BoardPage,
  Folder,
  LessonProject,
  LessonTemplateId,
} from '../../types/studio';
import { LESSON_TEMPLATES, TemplateIconName } from '../../data/templates';
import { PWAInstallButton } from '../../pwa/PWAInstallButton';
import appIconUrl from '../../assets/app-icon.png';

const PptxImportModal = React.lazy(() =>
  import('../pptx/PptxImportModal').then((m) => ({
    default: m.PptxImportModal,
  }))
);

interface HomeDashboardProps {
  projects: LessonProject[];
  folders: Folder[];
  settings: AppSettings;
  mediaCount: number;
  videosCount: number;
  onOpenProject: (id: string, present?: boolean) => void;
  onCreateProject: (params: {
    title: string;
    grade: string;
    subject: string;
    unit: string;
    teacher: string;
    folderId: string | null;
    template: LessonTemplateId;
    mode: BoardMode;
  }) => void;
  onCreateProjectFromPptx: (title: string, slides: BoardPage[]) => void;
  onDuplicateProject: (id: string) => void;
  onRenameProject: (id: string, nextTitle: string) => void;
  onEditProjectMeta: (
    id: string,
    patch: {
      title: string;
      grade: string;
      subject: string;
      unit: string;
      teacher: string;
    }
  ) => void;
  onDeleteProject: (id: string) => void;
  onMoveProjectFolder: (projectId: string, folderId: string | null) => void;
  onCreateFolder: (name: string, color: string) => void;
  onDeleteFolder: (id: string) => void;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  onOpenMediaLibrary: () => void;
  onOpenVideosLibrary: () => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onExportProjectJson: (id: string) => void;
  onToast: (text: string, tone?: 'info' | 'success' | 'error') => void;
}

const FOLDER_COLORS = ['#0284c7', '#d97706', '#059669', '#7c3aed', '#dc2626'];

function renderTemplateIcon(icon: TemplateIconName, className = 'w-5 h-5') {
  switch (icon) {
    case 'presentation':
      return <Presentation className={className} />;
    case 'grid':
      return <Grid className={className} />;
    case 'sigma':
      return <Sigma className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'triangle':
      return <Triangle className={className} />;
    case 'penTool':
      return <PenTool className={className} />;
    case 'fileCheck':
      return <FileCheck2 className={className} />;
    case 'lines':
      return <AlignJustify className={className} />;
    case 'bookOpen':
      return <BookOpen className={className} />;
    case 'layers':
      return <Layers className={className} />;
    default:
      return <Square className={className} />;
  }
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  projects,
  folders,
  settings,
  mediaCount,
  videosCount,
  onOpenProject,
  onCreateProject,
  onCreateProjectFromPptx,
  onDuplicateProject,
  onRenameProject: _onRenameProject,
  onEditProjectMeta,
  onDeleteProject,
  onMoveProjectFolder,
  onCreateFolder,
  onDeleteFolder,
  onToggleTheme,
  onOpenSettings,
  onOpenMediaLibrary,
  onOpenVideosLibrary,
  onExportBackup,
  onImportBackup,
  onExportProjectJson,
  onToast,
}) => {
  const backupInputRef = useRef<HTMLInputElement>(null);
  const [selectedFolder, setSelectedFolder] = useState<string | 'all' | 'none'>('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'updated' | 'created' | 'title'>('updated');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pptxImportOpen, setPptxImportOpen] = useState(false);

  // Modals
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newGrade, setNewGrade] = useState(settings.defaultGrade);
  const [newSubject, setNewSubject] = useState(settings.defaultSubject);
  const [newUnit, setNewUnit] = useState('الوحدة الأولى');
  const [newTeacher, setNewTeacher] = useState(settings.defaultTeacher);
  const [newFolderId, setNewFolderId] = useState<string | null>(null);
  const [newTemplate, setNewTemplate] = useState<LessonTemplateId>('proportion');
  const [newBoardMode, setNewBoardMode] = useState<BoardMode>('pages');

  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [folderName, setFolderName] = useState('');
  const [folderColor, setFolderColor] = useState(FOLDER_COLORS[0]);

  const [renameTarget, setRenameTarget] = useState<LessonProject | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editGrade, setEditGrade] = useState('');
  const [editSubject, setEditSubject] = useState('');
  const [editUnit, setEditUnit] = useState('');
  const [editTeacher, setEditTeacher] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<LessonProject | null>(null);
  const [moveTarget, setMoveTarget] = useState<LessonProject | null>(null);

  const openCreateWithTemplate = (tplId: LessonTemplateId) => {
    setNewTemplate(tplId);
    setNewBoardMode(tplId === 'proportion' ? 'pages' : 'pages');
    setNewGrade(settings.defaultGrade);
    setNewSubject(settings.defaultSubject);
    setNewTeacher(settings.defaultTeacher);
    setCreateOpen(true);
  };

  const openEditModal = (p: LessonProject) => {
    setRenameTarget(p);
    setEditTitle(p.title);
    setEditGrade(p.grade);
    setEditSubject(p.subject);
    setEditUnit(p.unit);
    setEditTeacher(p.teacher);
  };

  const lastProject = projects[0] ?? null;

  const subjects = useMemo(() => {
    const s = new Set<string>();
    projects.forEach((p) => {
      if (p.subject.trim()) s.add(p.subject.trim());
    });
    return Array.from(s);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let list = [...projects];
    if (selectedFolder === 'none') {
      list = list.filter((p) => !p.folderId);
    } else if (selectedFolder !== 'all') {
      list = list.filter((p) => p.folderId === selectedFolder);
    }

    if (filterSubject !== 'all') {
      list = list.filter((p) => p.subject.trim() === filterSubject);
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subject.toLowerCase().includes(q) ||
          p.grade.toLowerCase().includes(q) ||
          p.unit.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'updated') list.sort((a, b) => b.updatedAt - a.updatedAt);
    else if (sortBy === 'created') list.sort((a, b) => b.createdAt - a.createdAt);
    else list.sort((a, b) => a.title.localeCompare(b.title, 'ar'));

    return list;
  }, [projects, selectedFolder, filterSubject, search, sortBy]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateProject({
      title: newTitle || 'درس رياضيات جديد',
      grade: newGrade,
      subject: newSubject,
      unit: newUnit,
      teacher: newTeacher || settings.defaultTeacher,
      folderId: newFolderId,
      template: newTemplate,
      mode: newBoardMode,
    });
    setCreateOpen(false);
    setNewTitle('');
  };

  return (
    <div
      dir="rtl"
      className="h-screen w-screen flex flex-col bg-slate-50 dark:bg-[#090e1a] text-slate-900 dark:text-slate-100 overflow-hidden"
    >
      {/* Top Studio Header */}
      <header className="px-5 py-3.5 bg-white dark:bg-[#111a2e] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
              sidebarOpen
                ? 'bg-amber-500/15 border-amber-500/60 text-amber-600 dark:text-amber-400'
                : 'border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
            }`}
            title={sidebarOpen ? 'إغلاق قائمة المجلدات' : 'فتح قائمة المجلدات'}
            aria-label={sidebarOpen ? 'إغلاق قائمة المجلدات' : 'فتح قائمة المجلدات'}
          >
            {sidebarOpen ? (
              <PanelRightClose className="w-4 h-4" />
            ) : (
              <PanelRightOpen className="w-4 h-4" />
            )}
          </button>
          <div className="w-10 h-10 rounded-xl bg-[#0b1220] border border-amber-500/60 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
            <img
              src={appIconUrl}
              alt="Math Board Studio"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <span className="font-display font-extrabold text-lg tracking-tight whitespace-nowrap">
            Math Board Studio
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <button
            type="button"
            onClick={onOpenMediaLibrary}
            className="flex items-center gap-1.5 hover:text-amber-500 transition-colors whitespace-nowrap cursor-pointer"
          >
            <ImageIcon className="w-4 h-4 text-sky-500" />
            <span>مكتبة الوسائط ({mediaCount})</span>
          </button>
          <button
            type="button"
            onClick={onOpenVideosLibrary}
            className="flex items-center gap-1.5 hover:text-amber-500 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Film className="w-4 h-4 text-amber-500" />
            <span>استوديو الفيديو ({videosCount})</span>
          </button>
          <button
            type="button"
            onClick={onExportBackup}
            className="flex items-center gap-1.5 hover:text-emerald-500 transition-colors whitespace-nowrap cursor-pointer"
            title="حفظ نسخة احتياطية كاملة للدروس والمجلدات والوسائط (.json)"
          >
            <Download className="w-4 h-4 text-emerald-500" />
            <span>نسخ احتياطي</span>
          </button>
          <button
            type="button"
            onClick={() => backupInputRef.current?.click()}
            className="flex items-center gap-1.5 hover:text-sky-500 transition-colors whitespace-nowrap cursor-pointer"
            title="استعادة نسخة احتياطية أو استيراد درس (.json)"
          >
            <Upload className="w-4 h-4 text-sky-500" />
            <span>استعادة نسخة</span>
          </button>
        </nav>

        <input
          ref={backupInputRef}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onImportBackup(f);
            e.target.value = '';
          }}
        />

        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton />
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            title="تبديل المظهر الفاتح / الداكن"
          >
            {settings.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            title="إعدادات التطبيق"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPptxImportOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold whitespace-nowrap cursor-pointer shadow-sm"
            title="استيراد عرض PowerPoint (.pptx) كشرائح سبورة"
          >
            <Presentation className="w-4 h-4" />
            <span className="hidden sm:inline">استيراد PowerPoint</span>
            <span className="sm:hidden">PPTX</span>
          </button>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold whitespace-nowrap cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>درس جديد</span>
          </button>
        </div>
      </header>

      {/* Main Content Body */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Mobile Backdrop when sidebar is open */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="md:hidden fixed inset-0 bg-slate-950/40 z-20"
            aria-hidden="true"
          />
        )}

        {/* Collapsible Folders Sidebar */}
        {sidebarOpen && (
        <aside className="fixed md:static inset-y-0 right-0 top-[65px] md:top-auto z-30 w-64 md:w-60 shrink-0 bg-white dark:bg-[#0f172a] border-l border-slate-200 dark:border-slate-800 p-4 flex flex-col gap-4 overflow-y-auto studio-scroll shadow-xl md:shadow-none">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                المجلدات والتنظيم
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setNewFolderOpen((v) => !v)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-amber-500 cursor-pointer"
                  title="إنشاء مجلد جديد"
                >
                  <FolderPlus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer"
                  title="إغلاق القائمة"
                  aria-label="إغلاق القائمة"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {newFolderOpen && (
              <div className="mb-3 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2">
                <input
                  type="text"
                  value={folderName}
                  onChange={(e) => setFolderName(e.target.value)}
                  placeholder="اسم المجلد..."
                  className="w-full rounded-lg bg-white dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {FOLDER_COLORS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setFolderColor(c)}
                        className={`w-4 h-4 rounded-full cursor-pointer ${
                          folderColor === c ? 'ring-2 ring-white scale-110' : ''
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!folderName.trim()) return;
                      onCreateFolder(folderName.trim(), folderColor);
                      setFolderName('');
                      setNewFolderOpen(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-bold cursor-pointer"
                  >
                    إضافة
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setSelectedFolder('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  selectedFolder === 'all'
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>جميع الدروس</span>
                </span>
                <span className="font-mono tabular-nums text-slate-400">
                  {projects.length}
                </span>
              </button>

              {folders.map((f) => {
                const count = projects.filter((p) => p.folderId === f.id).length;
                return (
                  <div
                    key={f.id}
                    className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      selectedFolder === f.id
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedFolder(f.id)}
                      className="flex-1 flex items-center gap-2 text-right truncate cursor-pointer"
                    >
                      <FolderIcon
                        className="w-4 h-4 shrink-0"
                        style={{ color: f.color }}
                      />
                      <span className="truncate">{f.name}</span>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="font-mono tabular-nums text-slate-400">
                        {count}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (selectedFolder === f.id) setSelectedFolder('all');
                          onDeleteFolder(f.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/15 text-red-500 cursor-pointer"
                        title="حذف المجلد"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedFolder('none')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  selectedFolder === 'none'
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-500 dark:text-slate-400'
                }`}
              >
                <span>دروس غير مصنّفة</span>
                <span className="font-mono tabular-nums">
                  {projects.filter((p) => !p.folderId).length}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Quick links to Media, Videos & Backup */}
          <div className="md:hidden pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
            <button
              type="button"
              onClick={onOpenMediaLibrary}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              <span>مكتبة الوسائط</span>
              <span className="font-mono">{mediaCount}</span>
            </button>
            <button
              type="button"
              onClick={onOpenVideosLibrary}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              <span>الفيديوهات المسجلة</span>
              <span className="font-mono">{videosCount}</span>
            </button>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={onExportBackup}
                className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>نسخ احتياطي</span>
              </button>
              <button
                type="button"
                onClick={() => backupInputRef.current?.click()}
                className="flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-sky-600/15 text-sky-600 dark:text-sky-400 text-[11px] font-bold cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>استعادة</span>
              </button>
            </div>
          </div>
        </aside>
        )}

        {/* Main Lessons Area */}
        <main className="flex-1 overflow-y-auto studio-scroll p-6 space-y-6">
          {/* Resume Last Lesson Hero Strip */}
          {lastProject && (
            <section className="rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
              <div className="space-y-1 min-w-0">
                <div className="text-xs font-bold text-amber-500">
                  متابعة آخر درس
                </div>
                <h1 className="text-xl font-extrabold font-display truncate">
                  {lastProject.title}
                </h1>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{lastProject.grade}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lastProject.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lastProject.unit}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {lastProject.pages.length} صفحة
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openCreateWithTemplate('proportion')}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0b1220] hover:bg-[#1e293b] text-amber-400 border border-amber-500/60 text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  title="إنشاء درس عرض احترافي جديد مع إمكانية تعديل الاسم والمادة والوحدة"
                >
                  <Presentation className="w-4 h-4" />
                  <span>درس عرض احترافي</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenProject(lastProject.id, true)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  title="فتح الدرس فوراً بوضع الشرح والتسجيل"
                >
                  <Presentation className="w-4 h-4" />
                  <span>عرض وتسجيل</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenProject(lastProject.id, false)}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>فتح السبورة والمتابعة</span>
                </button>
              </div>
            </section>
          )}

          {/* Quick Icon-Based Editable Lesson Templates */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-extrabold text-slate-600 dark:text-slate-300">
                قوالب الدروس السريعة (اختر قالباً وعدّل اسم الدرس والبيانات)
              </h2>
            </div>
            <div className="flex items-center gap-2.5 overflow-x-auto studio-scroll pb-1">
              {LESSON_TEMPLATES.slice(0, 8).map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => openCreateWithTemplate(tpl.id)}
                  className="group flex flex-col items-center justify-center gap-1.5 min-w-[92px] px-3 py-2.5 rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-800 hover:border-amber-500/70 transition-colors cursor-pointer shrink-0 shadow-xs"
                  title={tpl.description}
                >
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: `${tpl.accent}1f`,
                      color: tpl.accent,
                    }}
                  >
                    {renderTemplateIcon(tpl.icon, 'w-5 h-5')}
                  </span>
                  <span className="text-[11px] font-bold whitespace-nowrap">
                    {tpl.shortName}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Filter, Search & View Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-[240px] max-w-md bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث عن درس، مادة، أو وحدة..."
                className="w-full bg-transparent text-xs focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="rounded-xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-semibold cursor-pointer"
              >
                <option value="all">كل المواد</option>
                {subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'updated' | 'created' | 'title')
                }
                className="rounded-xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-semibold cursor-pointer"
              >
                <option value="updated">الأحدث تعديلاً</option>
                <option value="created">تاريخ الإنشاء</option>
                <option value="title">الاسم (أبجدي)</option>
              </select>

              <div className="flex items-center p-1 rounded-xl bg-slate-200 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-slate-700 shadow-xs'
                      : 'text-slate-500'
                  }`}
                  title="عرض بطاقات"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-slate-700 shadow-xs'
                      : 'text-slate-500'
                  }`}
                  title="عرض قائمة"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Lessons Grid / List */}
          {filteredProjects.length === 0 ? (
            <div className="py-20 text-center rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-800 space-y-3">
              <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                لا توجد دروس مطابقة للبحث الحالي
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>إنشاء درس جديد</span>
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProjects.map((p) => (
                <article
                  key={p.id}
                  className="rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-800 hover:border-amber-500/70 transition-colors overflow-hidden flex flex-col"
                >
                  {/* Thumbnail preview */}
                  <button
                    type="button"
                    onClick={() => onOpenProject(p.id)}
                    className="aspect-video w-full bg-slate-100 dark:bg-[#0b1220] border-b border-slate-200 dark:border-slate-800 relative overflow-hidden cursor-pointer group"
                  >
                    {p.thumbnailDataUrl ? (
                      <img
                        src={p.thumbnailDataUrl}
                        alt={p.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-1">
                        <span className="font-serif text-3xl text-amber-500/80">
                          ∑ π
                        </span>
                        <span className="text-[11px]">
                          {p.mode === 'infinite' ? 'سبورة ممتدة' : `${p.pages.length} صفحات`}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-slate-950/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-extrabold">
                        تحرير الشرائح
                      </span>
                    </div>
                  </button>

                  {/* Card Body */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenProject(p.id)}
                        className="text-sm font-bold text-right hover:text-amber-500 transition-colors line-clamp-2 cursor-pointer"
                      >
                        {p.title}
                      </button>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        <span>{p.grade}</span>
                        <span aria-hidden="true">·</span>
                        <span>{p.subject}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono tabular-nums mt-1">
                        تعديل: {new Date(p.updatedAt).toLocaleDateString('ar-EG')} ·{' '}
                        {p.pages.length} صفحة
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProject(p.id, true)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500 text-amber-600 dark:text-amber-400 hover:text-slate-950 text-[11px] font-extrabold cursor-pointer transition-colors whitespace-nowrap shrink-0"
                        title="تشغيل عرض بوربوينت والتسجيل فوراً"
                      >
                        <Presentation className="w-3.5 h-3.5" />
                        <span>عرض بوربوينت</span>
                      </button>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                          title="تعديل اسم وبيانات الدرس"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDuplicateProject(p.id)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                          title="نسخ الدرس"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setMoveTarget(p)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                          title="نقل إلى مجلد"
                        >
                          <FolderInput className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            const { exportProjectPptx } = await import('../../pptx/pptxEngine');
                            await exportProjectPptx(p, { scope: 'all' });
                            onToast('تم تصدير الدرس كملف PowerPoint (.pptx)', 'success');
                          }}
                          className="p-1.5 rounded-lg hover:bg-amber-500/15 text-slate-500 hover:text-amber-500 cursor-pointer"
                          title="تصدير كملف PowerPoint (.pptx)"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onExportProjectJson(p.id)}
                          className="p-1.5 rounded-lg hover:bg-sky-500/15 text-slate-500 hover:text-sky-500 cursor-pointer"
                          title="تصدير ملف الدرس (.json) للمشاركة"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(p)}
                        className="p-1.5 rounded-lg hover:bg-red-500/15 text-slate-400 hover:text-red-500 cursor-pointer"
                        title="حذف الدرس"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              {filteredProjects.map((p) => (
                <div
                  key={p.id}
                  className="p-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(p.id)}
                    className="flex-1 text-right min-w-0 cursor-pointer"
                  >
                    <div className="text-sm font-bold truncate hover:text-amber-500">
                      {p.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {p.grade} · {p.subject} · {p.unit} ·{' '}
                      <span className="font-mono tabular-nums">
                        {new Date(p.updatedAt).toLocaleDateString('ar-EG')}
                      </span>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenProject(p.id)}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold cursor-pointer"
                    >
                      فتح
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditModal(p)}
                      className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      title="تعديل اسم وبيانات الدرس"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDuplicateProject(p.id)}
                      className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      title="نسخ"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const { exportProjectPptx } = await import('../../pptx/pptxEngine');
                        await exportProjectPptx(p, { scope: 'all' });
                        onToast('تم تصدير الدرس كملف PowerPoint (.pptx)', 'success');
                      }}
                      className="p-2 rounded-lg hover:bg-amber-500/15 text-amber-500 cursor-pointer"
                      title="تصدير PowerPoint (.pptx)"
                    >
                      <FileDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onExportProjectJson(p.id)}
                      className="p-2 rounded-lg hover:bg-sky-500/15 text-sky-500 cursor-pointer"
                      title="تصدير ملف الدرس (.json)"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(p)}
                      className="p-2 rounded-lg hover:bg-red-500/15 text-red-500 cursor-pointer"
                      title="حذف"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Create New Lesson Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCreateOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-bold font-display">
                إنشاء درس جديد
              </h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateSubmit}
              className="flex-1 overflow-y-auto studio-scroll p-5 space-y-4"
            >
              <div>
                <label className="block text-xs font-bold mb-1">
                  عنوان الدرس
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="مثال: الدرس الثاني - نظرية فيثاغورس"
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    الصف
                  </label>
                  <input
                    type="text"
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    المادة
                  </label>
                  <input
                    type="text"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    الوحدة
                  </label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    اسم الأستاذ
                  </label>
                  <input
                    type="text"
                    value={newTeacher}
                    onChange={(e) => setNewTeacher(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    المجلد
                  </label>
                  <select
                    value={newFolderId ?? ''}
                    onChange={(e) =>
                      setNewFolderId(e.target.value ? e.target.value : null)
                    }
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs cursor-pointer"
                  >
                    <option value="">بدون مجلد</option>
                    {folders.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    وضع السبورة
                  </label>
                  <div className="flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setNewBoardMode('pages')}
                      className={`flex-1 py-1.5 rounded-lg cursor-pointer ${
                        newBoardMode === 'pages'
                          ? 'bg-white dark:bg-slate-700 shadow-xs'
                          : 'text-slate-500'
                      }`}
                    >
                      شرائح منظمة
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewBoardMode('infinite')}
                      className={`flex-1 py-1.5 rounded-lg cursor-pointer ${
                        newBoardMode === 'infinite'
                          ? 'bg-white dark:bg-slate-700 shadow-xs'
                          : 'text-slate-500'
                      }`}
                    >
                      مساحة ممتدة لا نهائية
                    </button>
                  </div>
                </div>
              </div>

              {/* Lesson Templates with Icons */}
              <div>
                <label className="block text-xs font-bold mb-2">
                  اختر قالب البداية
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LESSON_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setNewTemplate(tpl.id)}
                      className={`p-2.5 rounded-xl border text-right transition-colors cursor-pointer flex items-start gap-2 ${
                        newTemplate === tpl.id
                          ? 'border-amber-500 bg-amber-500/15'
                          : 'border-slate-200 dark:border-slate-700 hover:border-sky-400'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{
                          backgroundColor: `${tpl.accent}22`,
                          color: tpl.accent,
                        }}
                      >
                        {renderTemplateIcon(tpl.icon, 'w-4 h-4')}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{tpl.shortName}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                          {tpl.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>إنشاء وفتح السبورة</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Full Edit Lesson Info Modal */}
      {renameTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setRenameTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-bold font-display">
              تعديل اسم وبيانات الدرس
            </h3>
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  اسم الدرس
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    المادة
                  </label>
                  <input
                    type="text"
                    value={editSubject}
                    onChange={(e) => setEditSubject(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    الصف
                  </label>
                  <input
                    type="text"
                    value={editGrade}
                    onChange={(e) => setEditGrade(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    الوحدة
                  </label>
                  <input
                    type="text"
                    value={editUnit}
                    onChange={(e) => setEditUnit(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    الأستاذ
                  </label>
                  <input
                    type="text"
                    value={editTeacher}
                    onChange={(e) => setEditTeacher(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-[#0b1220] border border-slate-300 dark:border-slate-700 px-3 py-2"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRenameTarget(null)}
                className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => {
                  if (editTitle.trim()) {
                    onEditProjectMeta(renameTarget.id, {
                      title: editTitle.trim(),
                      grade: editGrade,
                      subject: editSubject,
                      unit: editUnit,
                      teacher: editTeacher,
                    });
                  }
                  setRenameTarget(null);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                حفظ التعديلات
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Move Folder Modal */}
      {moveTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setMoveTarget(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-bold">نقل «{moveTarget.title}» إلى مجلد</h3>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  onMoveProjectFolder(moveTarget.id, null);
                  setMoveTarget(null);
                }}
                className="w-full text-right px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-500/20 text-xs font-semibold cursor-pointer"
              >
                بدون مجلد
              </button>
              {folders.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    onMoveProjectFolder(moveTarget.id, f.id);
                    setMoveTarget(null);
                  }}
                  className="w-full flex items-center gap-2 text-right px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-500/20 text-xs font-semibold cursor-pointer"
                >
                  <FolderIcon className="w-4 h-4" style={{ color: f.color }} />
                  <span>{f.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#111a2e] border border-slate-200 dark:border-slate-700 p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-sm font-bold text-red-500">تأكيد حذف الدرس</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              هل أنت متأكد من حذف درس «{deleteTarget.title}»؟ لا يمكن التراجع عن هذه العملية.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteProject(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold cursor-pointer"
              >
                نعم، احذف الدرس
              </button>
            </div>
          </div>
        </div>
      )}
      {/* PowerPoint Import Modal */}
      {pptxImportOpen && (
        <Suspense fallback={null}>
          <PptxImportModal
            mode="home"
            onCreateProjectFromSlides={onCreateProjectFromPptx}
            onClose={() => setPptxImportOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
};
