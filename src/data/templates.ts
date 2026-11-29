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

export interface TemplateMeta {
  id: LessonTemplateId;
  name: string;
  description: string;
  background: BoardBackground;
}

export const LESSON_TEMPLATES: TemplateMeta[] = [
  {
    id: 'proportion',
    name: 'سبورة التناسب (عرض احترافي)',
    description: 'شريحة غلاف داكنة بإطار ذهبي + شرائح شرح بترويسة جاهزة للتسجيل',
    background: 'white',
  },
  {
    id: 'white',
    name: 'سبورة بيضاء',
    description: 'مساحة نقية للكتابة الحرة والشرح',
    background: 'white',
  },
  {
    id: 'grid',
    name: 'مربعات رياضية',
    description: 'شبكة رسم بياني ومعادلات منظمة',
    background: 'grid',
  },
  {
    id: 'lined',
    name: 'خطوط مسطرة',
    description: 'أسطر واضحة لكتابة القوانين والخطوات',
    background: 'lined',
  },
  {
    id: 'geometry',
    name: 'هندسة',
    description: 'أشكال هندسية ومحاور إحداثية جاهزة',
    background: 'geometry',
  },
  {
    id: 'algebra',
    name: 'جبر ومعادلات',
    description: 'قالب منظم لحل المعادلات والكسور',
    background: 'grid',
  },
  {
    id: 'trig',
    name: 'مثلثات',
    description: 'مثلث قائم مع نسب مثلثية جاهزة',
    background: 'dots',
  },
  {
    id: 'exam',
    name: 'نموذج امتحان',
    description: 'ترويسة اختبار وتوزيع الأسئلة',
    background: 'lined',
  },
  {
    id: 'exercise',
    name: 'حل تمرين',
    description: 'صندوق المعطيات ومساحة خطوات الحل',
    background: 'dots',
  },
  {
    id: 'title',
    name: 'صفحة عنوان',
    description: 'غلاف احترافي لبداية الدرس',
    background: 'dark',
  },
  {
    id: 'blank',
    name: 'صفحة فارغة',
    description: 'سبورة داكنة مفتوحة بدون قيود',
    background: 'dark',
  },
];

export function createProportionCoverPage(meta?: {
  subject?: string;
  unit?: string;
  title?: string;
  teacher?: string;
}): BoardPage {
  const subjectText = meta?.subject || 'رياضيات الصف التاسع الأساسي - كتاب الهندسة';
  const unitText = meta?.unit || 'الوحدة الأولى: النسب المثلثية لزاوية حادة';
  const titleText = meta?.title || 'الدرس الأول: التناسب';
  const teacherText = meta?.teacher || 'الأستاذ محمد جمال نعمه';
  return {
    id: makeId('pg'),
    title: 'غلاف الدرس',
    background: 'dark',
    customBgColor: '#0b1220',
    extraHeight: 540,
    elements: [
      {
        id: makeId('txt'),
        type: 'text',
        x: 240,
        y: 185,
        width: 1120,
        height: 340,
        rotation: 0,
        html: `<div style="font-size:38px;font-weight:800;color:#ffffff;margin-bottom:14px">${subjectText}</div><div style="font-size:26px;font-weight:500;color:#0284c7;margin-bottom:16px">${unitText}</div><div style="font-size:48px;font-weight:800;color:#d97706">${titleText}</div>`,
        fontSize: 38,
        fontFamily: 'display',
        color: '#ffffff',
        bgColor: '#1e293b',
        borderColor: '#d97706',
        align: 'center',
        dir: 'rtl',
        step: 0,
      },
      {
        id: makeId('txt'),
        type: 'text',
        x: 470,
        y: 590,
        width: 660,
        height: 86,
        rotation: 0,
        html: `إعداد وتقديم: ${teacherText}`,
        fontSize: 28,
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

export function createPageFromTemplate(
  template: LessonTemplateId,
  pageTitle = 'صفحة 1'
): BoardPage {
  if (template === 'proportion') {
    return {
      id: makeId('pg'),
      title: pageTitle,
      background: 'white',
      customBgColor: '#f8fafc',
      extraHeight: 540,
      elements: [
        {
          id: makeId('txt'),
          type: 'text',
          x: 0,
          y: 0,
          width: 1600,
          height: 116,
          rotation: 0,
          html: `<div style="display:flex;justify-content:space-between;font-size:18px;color:#f59e0b;margin-bottom:6px"><span>رياضيات الصف التاسع الأساسي - كتاب الهندسة</span><span>${pageTitle}</span></div><div style="font-size:36px;font-weight:800;color:#ffffff">تعريف</div>`,
          fontSize: 32,
          fontFamily: 'display',
          color: '#ffffff',
          bgColor: '#111a2e',
          borderColor: '#f59e0b',
          align: 'right',
          dir: 'rtl',
          step: 0,
        },
        {
          id: makeId('txt'),
          type: 'text',
          x: 160,
          y: 200,
          width: 1280,
          height: 110,
          rotation: 0,
          html: 'اكتب الشرح أو القاعدة هنا — أو استخدم شريط الرموز والكسور ∑ والقلم للكتابة مباشرة.',
          fontSize: 34,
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

  if (template === 'title') {
    return {
      id: makeId('pg'),
      title: 'غلاف الدرس',
      background: 'dark',
      elements: [
        {
          id: makeId('txt'),
          type: 'text',
          x: 240,
          y: 220,
          width: 960,
          height: 150,
          rotation: 0,
          html: '<div style="font-weight:800">الدرس الأول: التناسب والنسب المثلثية</div><div style="font-size:26px;color:#38bdf8;margin-top:12px">الوحدة الأولى · رياضيات الصف التاسع الأساسي</div>',
          fontSize: 44,
          fontFamily: 'display',
          color: '#f8fafc',
          bgColor: '#1e293b',
          borderColor: '#f59e0b',
          align: 'center',
          dir: 'rtl',
          step: 0,
        },
        {
          id: makeId('txt'),
          type: 'text',
          x: 420,
          y: 440,
          width: 600,
          height: 80,
          rotation: 0,
          html: 'إعداد وتقديم: الأستاذ محمد جمال نعمه',
          fontSize: 28,
          fontFamily: 'display',
          color: '#ffffff',
          bgColor: '#0284c7',
          borderColor: 'transparent',
          align: 'center',
          dir: 'rtl',
          step: 0,
        },
      ],
      strokes: [],
    };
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
          x: 780,
          y: 80,
          width: 560,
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
          x: 180,
          y: 160,
          width: 360,
          height: 300,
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
          x: 720,
          y: 70,
          width: 620,
          height: 85,
          rotation: 0,
          html: '<b>القاعدة الجبرية:</b> انقر مرتين على المعادلة لتعديلها بمحرر الرياضيات.',
          fontSize: 26,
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
          x: 240,
          y: 210,
          width: 480,
          height: 110,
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
          x: 160,
          y: 160,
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
          x: 600,
          y: 190,
          width: 560,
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
          x: 180,
          y: 60,
          width: 1080,
          height: 95,
          rotation: 0,
          html: '<b>نموذج اختبار تفاعلي — أجب عن الأسئلة الآتية مع توضيح خطوات الحل:</b>',
          fontSize: 28,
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
          x: 720,
          y: 200,
          width: 540,
          height: 90,
          rotation: 0,
          html: '<b>السؤال الأول:</b> حل المعادلة التربيعية الآتية وأوجد جذورها:',
          fontSize: 25,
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
          x: 240,
          y: 210,
          width: 400,
          height: 85,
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
          x: 160,
          y: 65,
          width: 1100,
          height: 100,
          rotation: 0,
          html: '<b>تمرين تطبيقي:</b> أوجد طول الوتر في مثلث قائم أطوال ضلعيه القائمين ٦ سم و ٨ سم.',
          fontSize: 28,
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
          x: 700,
          y: 220,
          width: 520,
          height: 100,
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

  const meta = LESSON_TEMPLATES.find((t) => t.id === template);
  return {
    id: makeId('pg'),
    title: pageTitle,
    background: meta?.background ?? 'white',
    elements: [],
    strokes: [],
  };
}

export function createNewProject(
  params: {
    title: string;
    grade: string;
    subject: string;
    unit: string;
    teacher: string;
    folderId: string | null;
    template: LessonTemplateId;
    mode: 'infinite' | 'pages';
  }
): LessonProject {
  const now = Date.now();
  const initialPages =
    params.template === 'proportion'
      ? [
          createProportionCoverPage({
            subject: params.subject
              ? `${params.grade} - ${params.subject}`
              : undefined,
            unit: params.unit,
            title: params.title,
            teacher: params.teacher,
          }),
          createPageFromTemplate('proportion', params.title || 'تعريف'),
        ]
      : [createPageFromTemplate(params.template, 'الصفحة 1')];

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
            x: 680,
            y: 70,
            width: 660,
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
            x: 240,
            y: 200,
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
