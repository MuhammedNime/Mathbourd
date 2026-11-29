import {
  AppSettings,
  BoardBackground,
  BoardPage,
  Folder,
  LessonProject,
  LessonTemplateId,
} from '../types/studio';

export function makeId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

export type TemplateIconName =
  | 'presentation'
  | 'square'
  | 'grid'
  | 'lines'
  | 'compass'
  | 'sigma'
  | 'triangle'
  | 'fileCheck'
  | 'penTool'
  | 'bookOpen'
  | 'layers';

export interface TemplateMeta {
  id: LessonTemplateId;
  name: string;
  shortName: string;
  description: string;
  background: BoardBackground;
  icon: TemplateIconName;
  accent: string;
}

export interface ProjectHeaderMeta {
  grade?: string;
  subject?: string;
  unit?: string;
  title?: string;
  teacher?: string;
}

export const LESSON_TEMPLATES: TemplateMeta[] = [
  {
    id: 'proportion',
    name: 'عرض درس احترافي (قابل للتعديل)',
    shortName: 'عرض احترافي',
    description: 'غلاف أنيق + شرائح شرح بترويسة تتغير تلقائياً حسب اسم الدرس',
    background: 'white',
    icon: 'presentation',
    accent: '#f59e0b',
  },
  {
    id: 'grid',
    name: 'مربعات رياضية',
    shortName: 'مربعات',
    description: 'شبكة رسم بياني ومعادلات منظمة',
    background: 'grid',
    icon: 'grid',
    accent: '#0284c7',
  },
  {
    id: 'algebra',
    name: 'جبر ومعادلات',
    shortName: 'جبر',
    description: 'قالب منظم لحل المعادلات والكسور',
    background: 'grid',
    icon: 'sigma',
    accent: '#7c3aed',
  },
  {
    id: 'geometry',
    name: 'هندسة وأشكال',
    shortName: 'هندسة',
    description: 'أشكال هندسية ومحاور إحداثية جاهزة',
    background: 'geometry',
    icon: 'compass',
    accent: '#0ea5e9',
  },
  {
    id: 'trig',
    name: 'حساب المثلثات',
    shortName: 'مثلثات',
    description: 'مثلث قائم مع نسب مثلثية جاهزة',
    background: 'dots',
    icon: 'triangle',
    accent: '#06b6d4',
  },
  {
    id: 'exercise',
    name: 'حل تمرين',
    shortName: 'تمرين',
    description: 'صندوق المعطيات ومساحة خطوات الحل',
    background: 'dots',
    icon: 'penTool',
    accent: '#10b981',
  },
  {
    id: 'exam',
    name: 'نموذج اختبار',
    shortName: 'اختبار',
    description: 'ترويسة اختبار وتوزيع الأسئلة',
    background: 'lined',
    icon: 'fileCheck',
    accent: '#d97706',
  },
  {
    id: 'lined',
    name: 'خطوط مسطرة',
    shortName: 'مسطرة',
    description: 'أسطر واضحة لكتابة القوانين والخطوات',
    background: 'lined',
    icon: 'lines',
    accent: '#3b82f6',
  },
  {
    id: 'white',
    name: 'سبورة بيضاء',
    shortName: 'بيضاء',
    description: 'مساحة نقية للكتابة الحرة والشرح',
    background: 'white',
    icon: 'square',
    accent: '#64748b',
  },
  {
    id: 'title',
    name: 'صفحة عنوان',
    shortName: 'غلاف',
    description: 'غلاف احترافي لبداية الدرس',
    background: 'dark',
    icon: 'bookOpen',
    accent: '#f59e0b',
  },
  {
    id: 'blank',
    name: 'صفحة داكنة',
    shortName: 'داكنة',
    description: 'سبورة داكنة مفتوحة بدون قيود',
    background: 'dark',
    icon: 'layers',
    accent: '#475569',
  },
];

export function createLessonCoverPage(meta?: ProjectHeaderMeta): BoardPage {
  const gradePart = meta?.grade?.trim() || 'الصف التاسع الأساسي';
  const subjectPart = meta?.subject?.trim() || 'الرياضيات';
  const subjectLine = subjectPart.includes(gradePart)
    ? subjectPart
    : `${subjectPart} · ${gradePart}`;
  const unitText = meta?.unit?.trim() || 'الوحدة الدراسية';
  const titleText = meta?.title?.trim() || 'عنوان الدرس الجديد';
  const teacherText = meta?.teacher?.trim() || 'الأستاذ محمد جمال نعمه';

  return {
    id: makeId('pg'),
    title: 'غلاف الدرس',
    background: 'dark',
    customBgColor: '#0b1220',
    elements: [
      {
        id: makeId('txt'),
        type: 'text',
        x: 180,
        y: 80,
        width: 920,
        height: 68,
        rotation: 0,
        html: subjectLine,
        fontSize: 28,
        fontFamily: 'display',
        color: '#f8fafc',
        bgColor: '#1e293b',
        borderColor: '#334155',
        align: 'center',
        dir: 'rtl',
        bold: true,
        step: 0,
      },
      {
        id: makeId('txt'),
        type: 'text',
        x: 180,
        y: 170,
        width: 920,
        height: 155,
        rotation: 0,
        html: titleText,
        fontSize: 44,
        fontFamily: 'display',
        color: '#f59e0b',
        bgColor: '#111a2e',
        borderColor: '#d97706',
        align: 'center',
        dir: 'rtl',
        bold: true,
        step: 0,
      },
      {
        id: makeId('txt'),
        type: 'text',
        x: 240,
        y: 345,
        width: 800,
        height: 62,
        rotation: 0,
        html: unitText,
        fontSize: 26,
        fontFamily: 'display',
        color: '#38bdf8',
        bgColor: 'transparent',
        borderColor: 'transparent',
        align: 'center',
        dir: 'rtl',
        bold: false,
        step: 0,
      },
      {
        id: makeId('txt'),
        type: 'text',
        x: 340,
        y: 445,
        width: 600,
        height: 76,
        rotation: 0,
        html: `إعداد وتقديم: ${teacherText}`,
        fontSize: 26,
        fontFamily: 'display',
        color: '#ffffff',
        bgColor: '#0284c7',
        borderColor: 'transparent',
        align: 'center',
        dir: 'rtl',
        bold: true,
        step: 0,
      },
    ],
    strokes: [],
  };
}

// Backward-compatible alias
export const createProportionCoverPage = createLessonCoverPage;

export function createHeaderSlidePage(
  meta?: ProjectHeaderMeta,
  pageTitle = 'شريحة شرح',
  heading = 'المفهوم الأساسي'
): BoardPage {
  const subjectText = [meta?.subject?.trim(), meta?.grade?.trim()]
    .filter(Boolean)
    .join(' · ') || 'الرياضيات';
  const lessonTitle = meta?.title?.trim() || pageTitle;

  return {
    id: makeId('pg'),
    title: pageTitle,
    background: 'white',
    customBgColor: '#f8fafc',
    elements: [
      {
        id: makeId('txt'),
        type: 'text',
        x: 32,
        y: 20,
        width: 1216,
        height: 92,
        rotation: 0,
        html: `<div style="display:flex;justify-content:space-between;font-size:17px;color:#f59e0b;margin-bottom:4px"><span>${subjectText}</span><span>${lessonTitle}</span></div><div style="font-size:30px;font-weight:800;color:#ffffff">${heading}</div>`,
        fontSize: 28,
        fontFamily: 'display',
        color: '#ffffff',
        bgColor: '#111a2e',
        borderColor: '#f59e0b',
        align: 'right',
        dir: 'rtl',
        bold: true,
        step: 0,
      },
      {
        id: makeId('txt'),
        type: 'text',
        x: 80,
        y: 145,
        width: 1120,
        height: 95,
        rotation: 0,
        html: 'اكتب الشرح أو القاعدة هنا — ويمكنك تعديل العنوان أعلاه بالنقر المزدوج.',
        fontSize: 28,
        fontFamily: 'display',
        color: '#0f172a',
        bgColor: 'transparent',
        borderColor: 'transparent',
        align: 'right',
        dir: 'rtl',
        step: 0,
      },
    ],
    strokes: [],
  };
}

export function createPageFromTemplate(
  template: LessonTemplateId,
  pageTitle = 'صفحة 1',
  meta?: ProjectHeaderMeta
): BoardPage {
  if (template === 'proportion') {
    return createHeaderSlidePage(meta, pageTitle, pageTitle || 'تعريف');
  }

  if (template === 'title') {
    return createLessonCoverPage(meta);
  }

  if (template === 'geometry') {
    return {
      id: makeId('pg'),
      title: pageTitle,
      background: 'geometry',
      elements: [
        {
          id: makeId('txt'),
          type: 'text',
          x: 680,
          y: 60,
          width: 520,
          height: 90,
          rotation: 0,
          html: '<b>دراسة الشكل الهندسي:</b> حرّك رؤوس المثلث أو استخدم المسطرة والمنقلة للقياس.',
          fontSize: 24,
          fontFamily: 'sans',
          color: '#0f172a',
          bgColor: '#ffffff',
          borderColor: '#cbd5e1',
          align: 'right',
          dir: 'rtl',
          step: 0,
        },
        {
          id: makeId('geo'),
          type: 'geometry',
          kind: 'triangle',
          x: 160,
          y: 140,
          width: 340,
          height: 290,
          rotation: 0,
          strokeColor: '#0284c7',
          fillColor: '#0ea5e9',
          fillOpacity: 0.12,
          strokeWidth: 3.5,
          vertices: [
            { x: 0.5, y: 0.08 },
            { x: 0.9, y: 0.88 },
            { x: 0.1, y: 0.88 },
          ],
          vertexLabels: ['أ', 'ب', 'جـ'],
          showAngles: true,
          showSides: true,
          step: 0,
        },
      ],
      strokes: [],
    };
  }

  if (template === 'algebra') {
    return {
      id: makeId('pg'),
      title: pageTitle,
      background: 'grid',
      elements: [
        {
          id: makeId('txt'),
          type: 'text',
          x: 620,
          y: 65,
          width: 560,
          height: 85,
          rotation: 0,
          html: '<b>القاعدة الجبرية:</b> انقر مرتين على المعادلة لتعديلها بمحرر الرياضيات.',
          fontSize: 25,
          fontFamily: 'sans',
          color: '#0f172a',
          bgColor: '#fef3c7',
          borderColor: '#f59e0b',
          align: 'right',
          dir: 'rtl',
          step: 0,
        },
        {
          id: makeId('eq'),
          type: 'equation',
          x: 160,
          y: 195,
          width: 480,
          height: 115,
          rotation: 0,
          latex: '\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c',
          color: '#0f172a',
          fontSize: 34,
          bgColor: 'transparent',
          step: 0,
        },
      ],
      strokes: [],
    };
  }

  if (template === 'trig') {
    return {
      id: makeId('pg'),
      title: pageTitle,
      background: 'dots',
      elements: [
        {
          id: makeId('geo'),
          type: 'geometry',
          kind: 'rightTriangle',
          x: 140,
          y: 150,
          width: 340,
          height: 280,
          rotation: 0,
          strokeColor: '#0284c7',
          fillColor: '#38bdf8',
          fillOpacity: 0.1,
          strokeWidth: 4,
          vertices: [
            { x: 0.12, y: 0.1 },
            { x: 0.12, y: 0.9 },
            { x: 0.9, y: 0.9 },
          ],
          vertexLabels: ['أ', 'ب', 'جـ'],
          showAngles: true,
          showSides: true,
          step: 0,
        },
        {
          id: makeId('eq'),
          type: 'equation',
          x: 560,
          y: 185,
          width: 580,
          height: 140,
          rotation: 0,
          latex:
            '\\sin(\\theta) = \\frac{\\text{المقابل}}{\\text{الوتر}}, \\quad \\cos(\\theta) = \\frac{\\text{المجاور}}{\\text{الوتر}}',
          color: '#0f172a',
          fontSize: 28,
          bgColor: 'transparent',
          step: 0,
        },
      ],
      strokes: [],
    };
  }

  if (template === 'exam') {
    return {
      id: makeId('pg'),
      title: pageTitle,
      background: 'lined',
      elements: [
        {
          id: makeId('txt'),
          type: 'text',
          x: 120,
          y: 50,
          width: 1040,
          height: 88,
          rotation: 0,
          html: `<b>${meta?.title?.trim() || 'نموذج اختبار تفاعلي'} — أجب عن الأسئلة الآتية مع توضيح خطوات الحل:</b>`,
          fontSize: 26,
          fontFamily: 'display',
          color: '#0f172a',
          bgColor: '#e0f2fe',
          borderColor: '#0284c7',
          align: 'right',
          dir: 'rtl',
          step: 0,
        },
        {
          id: makeId('txt'),
          type: 'text',
          x: 640,
          y: 185,
          width: 520,
          height: 86,
          rotation: 0,
          html: '<b>السؤال الأول:</b> حل المعادلة التربيعية الآتية وأوجد جذورها:',
          fontSize: 24,
          fontFamily: 'sans',
          color: '#0f172a',
          bgColor: 'transparent',
          borderColor: 'transparent',
          align: 'right',
          dir: 'rtl',
          step: 0,
        },
        {
          id: makeId('eq'),
          type: 'equation',
          x: 160,
          y: 190,
          width: 400,
          height: 90,
          rotation: 0,
          latex: 'x^2 - 5x + 6 = 0',
          color: '#b45309',
          fontSize: 32,
          bgColor: 'transparent',
          step: 0,
        },
      ],
      strokes: [],
    };
  }

  if (template === 'exercise') {
    return {
      id: makeId('pg'),
      title: pageTitle,
      background: 'dots',
      elements: [
        {
          id: makeId('txt'),
          type: 'text',
          x: 120,
          y: 55,
          width: 1040,
          height: 95,
          rotation: 0,
          html: '<b>تمرين تطبيقي:</b> أوجد طول الوتر في مثلث قائم أطوال ضلعيه القائمين ٦ سم و ٨ سم.',
          fontSize: 26,
          fontFamily: 'sans',
          color: '#0f172a',
          bgColor: '#ffffff',
          borderColor: '#0284c7',
          align: 'right',
          dir: 'rtl',
          step: 0,
        },
        {
          id: makeId('eq'),
          type: 'equation',
          x: 620,
          y: 205,
          width: 520,
          height: 110,
          rotation: 0,
          latex: 'c = \\sqrt{a^2 + b^2} = \\sqrt{6^2 + 8^2} = 10',
          color: '#047857',
          fontSize: 30,
          bgColor: 'transparent',
          step: 1,
        },
      ],
      strokes: [],
    };
  }

  const metaTpl = LESSON_TEMPLATES.find((t) => t.id === template);
  return {
    id: makeId('pg'),
    title: pageTitle,
    background: metaTpl?.background ?? 'white',
    elements: [],
    strokes: [],
  };
}

export function createNewProject(params: {
  title: string;
  grade: string;
  subject: string;
  unit: string;
  teacher: string;
  folderId: string | null;
  template: LessonTemplateId;
  mode: 'infinite' | 'pages';
}): LessonProject {
  const now = Date.now();
  const meta: ProjectHeaderMeta = {
    grade: params.grade,
    subject: params.subject,
    unit: params.unit,
    title: params.title,
    teacher: params.teacher,
  };
  const initialPages =
    params.template === 'proportion'
      ? [
          createLessonCoverPage(meta),
          createHeaderSlidePage(meta, 'الشريحة 1', 'تعريف ومفهوم الدرس'),
        ]
      : [createPageFromTemplate(params.template, 'الصفحة 1', meta)];

  return {
    id: makeId('lesson'),
    title: params.title.trim() || 'درس رياضيات جديد',
    grade: params.grade.trim(),
    subject: params.subject.trim(),
    unit: params.unit.trim(),
    teacher: params.teacher.trim(),
    folderId: params.folderId,
    template: params.template,
    mode: params.template === 'proportion' ? 'pages' : params.mode,
    pages: initialPages,
    activePageIndex: 0,
    viewport: { x: 0, y: 0, zoom: 1 },
    thumbnailDataUrl: null,
    createdAt: now,
    updatedAt: now,
  };
}

export function createStarterData(settings: AppSettings): {
  folders: Folder[];
  projects: LessonProject[];
} {
  const f1: Folder = {
    id: 'folder_grade9',
    name: 'الصف التاسع - الهندسة',
    color: '#0284c7',
    createdAt: Date.now() - 100000,
  };
  const f2: Folder = {
    id: 'folder_algebra',
    name: 'الجبر والمعادلات',
    color: '#d97706',
    createdAt: Date.now() - 50000,
  };

  const p1: LessonProject = {
    id: 'lesson_starter_proportion',
    title: 'التناسب والنسب المثلثية لزاوية حادة',
    grade: settings.defaultGrade || 'الصف التاسع الأساسي',
    subject: 'الهندسة',
    unit: 'الوحدة الأولى',
    teacher: settings.defaultTeacher || 'الأستاذ محمد جمال نعمه',
    folderId: f1.id,
    template: 'trig',
    mode: 'infinite',
    pages: [
      createPageFromTemplate('trig', 'النسب المثلثية'),
      createPageFromTemplate('algebra', 'خاصية التناسب'),
    ],
    activePageIndex: 0,
    viewport: { x: 0, y: 0, zoom: 1 },
    thumbnailDataUrl: null,
    createdAt: Date.now() - 3600 * 1000,
    updatedAt: Date.now() - 600 * 1000,
  };

  const p2: LessonProject = {
    id: 'lesson_starter_quadratics',
    title: 'حل المعادلات التربيعية بالقانون العام',
    grade: settings.defaultGrade || 'الصف التاسع الأساسي',
    subject: 'الجبر',
    unit: 'الوحدة الثانية',
    teacher: settings.defaultTeacher || 'الأستاذ محمد جمال نعمه',
    folderId: f2.id,
    template: 'algebra',
    mode: 'pages',
    pages: [
      {
        id: makeId('pg'),
        title: 'القانون العام',
        background: 'grid',
        elements: [
          {
            id: makeId('txt'),
            type: 'text',
            x: 560,
            y: 65,
            width: 620,
            height: 90,
            rotation: 0,
            html: '<b>القانون العام لحل المعادلة التربيعية:</b>',
            fontSize: 30,
            fontFamily: 'display',
            color: '#0f172a',
            bgColor: '#ffffff',
            borderColor: '#cbd5e1',
            align: 'right',
            dir: 'rtl',
            step: 0,
          },
          {
            id: makeId('eq'),
            type: 'equation',
            x: 160,
            y: 195,
            width: 560,
            height: 120,
            rotation: 0,
            latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
            color: '#0284c7',
            fontSize: 38,
            bgColor: 'transparent',
            step: 0,
          },
        ],
        strokes: [],
      },
    ],
    activePageIndex: 0,
    viewport: { x: 0, y: 0, zoom: 1 },
    thumbnailDataUrl: null,
    createdAt: Date.now() - 7200 * 1000,
    updatedAt: Date.now() - 3600 * 1000,
  };

  return { folders: [f1, f2], projects: [p1, p2] };
}
