import type { Tool, Note, Prompt, Project, CodeSnippet, ProjectFile, Tip } from '@/types';

const DATE = '2026-04-20T10:00:00.000Z';

export function seedData(): {
  tools: Tool[];
  notes: Note[];
  prompts: Prompt[];
  projects: Project[];
  codes: CodeSnippet[];
  files: ProjectFile[];
  tips: Tip[];
} {
  return {
    // ────────────────────── Tools (8 items) ──────────────────────
    tools: [
      {
        id: 'seed-tool-1',
        name: 'GitHub',
        url: 'https://github.com',
        category: 'إدارة أكواد',
        description: 'منصة استضافة الكود المصدري',
        tags: ['git', 'GitHub', 'collaboration'],
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tool-2',
        name: 'VS Code Web',
        url: 'https://vscode.dev',
        category: 'أدوات تطوير',
        description: 'محرر الأكواد في المتصفح',
        tags: ['editor', 'VS Code', 'web'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tool-3',
        name: 'ChatGPT',
        url: 'https://chat.openai.com',
        category: 'ذكاء اصطناعي',
        description: 'مساعد الذكاء الاصطناعي من OpenAI',
        tags: ['AI', 'chat', 'GPT'],
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tool-4',
        name: 'Claude',
        url: 'https://claude.ai',
        category: 'ذكاء اصطناعي',
        description: 'مساعد ذكاء اصطناعي من Anthropic',
        tags: ['AI', 'Claude', 'chat'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tool-5',
        name: 'Figma',
        url: 'https://figma.com',
        category: 'تصميم',
        description: 'أداة التصميم التعاوني',
        tags: ['design', 'UI', 'UX'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tool-6',
        name: 'Vercel',
        url: 'https://vercel.com',
        category: 'استضافة',
        description: 'منصة نشر تطبيقات الويب',
        tags: ['hosting', 'deployment', 'Next.js'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tool-7',
        name: 'Netlify',
        url: 'https://netlify.com',
        category: 'استضافة',
        description: 'منصة استضافة المواقع الثابتة',
        tags: ['hosting', 'JAMstack', 'static'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tool-8',
        name: 'Postman',
        url: 'https://postman.com',
        category: 'أدوات تطوير',
        description: 'أداة اختبار واجهات برمجة التطبيقات',
        tags: ['API', 'testing', 'REST'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
    ],

    // ────────────────────── Notes (5 items) ──────────────────────
    notes: [
      {
        id: 'seed-note-1',
        title: 'دليل إعداد بيئة التطوير',
        content: `<h2>دليل إعداد بيئة التطوير</h2>
<p>فيما يلي الخطوات الأساسية لإعداد بيئة تطوير متكاملة:</p>
<h3>1. تثبيت Node.js</h3>
<p>قم بتحميل Node.js من الموقع الرسمي <a href="https://nodejs.org" target="_blank">nodejs.org</a> واختر الإصدار LTS. بعد التثبيت تأكد من التشغيل الصحيح:</p>
<ul>
<li>تحقق من إصدار Node: <code>node --version</code></li>
<li>تحقق من إصدار npm: <code>npm --version</code></li>
</ul>
<h3>2. تثبيت VS Code</h3>
<p>حمّل محرر VS Code من <a href="https://code.visualstudio.com" target="_blank">code.visualstudio.com</a>. يُنصح بتثبيت الإضافات التالية:</p>
<ul>
<li>ES7+ React/Redux/React-Native Snippets</li>
<li>Prettier - Code Formatter</li>
<li>ESLint</li>
<li>GitLens</li>
</ul>
<h3>3. إعداد Git</h3>
<p>ثبّت Git من <a href="https://git-scm.com" target="_blank">git-scm.com</a> وقم بإعداد اسم المستخدم والبريد الإلكتروني:</p>
<ul>
<li><code>git config --global user.name "اسمك"</code></li>
<li><code>git config --global user.email "بريدك@الإلكتروني.com"</code></li>
</ul>`,
        tags: ['تطوير', 'إعداد', 'أدوات'],
        category: 'تطوير',
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-note-2',
        title: 'مبادئ التصميم المتجاوب',
        content: `<h2>مبادئ التصميم المتجاوب</h2>
<p>التصميم المتجاوب يجعل موقعك يعمل بشكل ممتاز على جميع الأجهزة والشاشات.</p>
<h3>1. التفكير من الهاتف أولاً (Mobile-First)</h3>
<p>ابدأ بتصميم النسخة المحمولة ثموسّع التصميم للشاشات الأكبر باستخدام media queries.</p>
<h3>2. استخدام Flexbox</h3>
<p>Flexbox مثالي لتوزيع العناصر في صف أو عمود مع محاذاة مرنة:</p>
<ul>
<li>استخدم <code>display: flex</code> للحاوية</li>
<li>استخدم <code>justify-content</code> و <code>align-items</code> للمحاذاة</li>
<li>استخدم <code>flex-wrap: wrap</code> للالتفاف</li>
</ul>
<h3>3. استخدام CSS Grid</h3>
<p>CSS Grid مثالي لتنسيق الشبكات المعقدة:</p>
<ul>
<li>استخدم <code>grid-template-columns</code> لتحديد الأعمدة</li>
<li>استخدم <code>grid-template-rows</code> لتحديد الصفوف</li>
<li>استخدم <code>gap</code> للمسافات بين العناصر</li>
</ul>
<h3>4. Media Queries</h3>
<p>استخدم نقاط التوقف القياسية: 640px (sm)، 768px (md)، 1024px (lg)، 1280px (xl).</p>`,
        tags: ['تصميم', 'CSS', 'responsive'],
        category: 'تصميم',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-note-3',
        title: 'أفضل ممارسات React',
        content: `<h2>أفضل ممارسات React</h2>
<p>اتبع هذه الممارسات لكتابة مكونات React نظيفة وفعالة:</p>
<h3>1. تقسيم المكونات</h3>
<p>قسّم المكونات الكبيرة إلى مكونات صغيرة قابلة لإعادة الاستخدام. كل مكون يجب أن يكون مسؤولاً عن مهمة واحدة فقط (مبدأ المسؤولية الفردية).</p>
<h3>2. استخدام Hooks بفعالية</h3>
<ul>
<li><code>useState</code> لإدارة الحالة المحلية</li>
<li><code>useEffect</code> للتعامل مع الآثار الجانبية (مع تحديد التبعيات بدقة)</li>
<li><code>useMemo</code> و <code>useCallback</code> لتحسين الأداء</li>
<li><code>useRef</code> للوصول المباشر لعنصر DOM</li>
</ul>
<h3>3. إدارة الحالة</h3>
<p>استخدم Context API للحالة المشتركة بين المكونات القريبة. للحالة المعقدة والموزعة، استخدم Zustand أو Redux Toolkit.</p>`,
        tags: ['React', 'JavaScript', 'مكونات'],
        category: 'تطوير',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-note-4',
        title: 'أساسيات TypeScript',
        content: `<h2>أساسيات TypeScript</h2>
<p>TypeScript يضيف نظام الأنواع الثابتة إلى JavaScript مما يمنع الأخطاء ويحسن تجربة التطوير.</p>
<h3>1. الأنواع الأساسية</h3>
<ul>
<li><code>string</code> للنصوص</li>
<li><code>number</code> للأرقام</li>
<li><code>boolean</code> للقيم المنطقية</li>
<li><code>Array&lt;T&gt;</code> أو <code>T[]</code> للمصفوفات</li>
<li><code>tuple</code> للمصفوفات ذات طول و أنواع محددة</li>
</ul>
<h3>2. الواجهات (Interfaces)</h3>
<p>استخدم الواجهات لتعريف هيكل الكائنات:</p>
<ul>
<li>تحدد شكل الكائن وخصائصه</li>
<li>تدعم الوراثة مع <code>extends</code></li>
<li>تدعم الخصائص الاختيارية بـ <code>?</code></li>
</ul>
<h3>3. الأنواع العامة (Generics)</h3>
<p>الأنواع العامة تسمح بكتابة كود مرن وقابل لإعادة الاستخدام مع الحفاظ على سلامة الأنواع.</p>`,
        tags: ['TypeScript', 'JavaScript', 'أنواع'],
        category: 'تطوير',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-note-5',
        title: 'دليل أمان الويب',
        content: `<h2>دليل أمان الويب</h2>
<p>حماية تطبيقات الويب من التهديدات الأمنية أمر بالغ الأهمية. إليك أبرز الثغرات وكيفية الحماية منها:</p>
<h3>1. هجمات XSS (Cross-Site Scripting)</h3>
<p>تنشأ عندما يتم حقن كود خبيث في صفحات الويب. للحماية:</p>
<ul>
<li>استخدم <code>textContent</code> بدلاً من <code>innerHTML</code> قدر الإمكان</li>
<li>استخدم DOMPurify لتنظيف مدخلات HTML</li>
<li>فعّل Content Security Policy (CSP)</li>
</ul>
<h3>2. هجمات CSRF (Cross-Site Request Forgery)</h3>
<p>تنشأ عندما يجبر الموقع المستخدم على تنفيذ إجراء غير مرغوب. للحماية:</p>
<ul>
<li>استخدم CSRF tokens</li>
<li>تحقق من رأس Origin</li>
<li>استخدم SameSite cookies</li>
</ul>
<h3>3. استخدام HTTPS</h3>
<p>تأكد من استخدام HTTPS لتشفير جميع الاتصالات. حمّل شهادة SSL مجانية من Let's Encrypt.</p>
<h3>4. المصادقة والتفويض</h3>
<ul>
<li>استخدم JWT أو Session-based authentication</li>
<li>خزّن كلمات المرور بشكل مشفر باستخدام bcrypt</li>
<li>نفّذ سياسة كلمات مرور قوية</li>
</ul>`,
        tags: ['أمان', 'ويب', 'حماية'],
        category: 'أمان',
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
    ],

    // ────────────────────── Prompts (6 items) ──────────────────────
    prompts: [
      {
        id: 'seed-prompt-1',
        title: 'كتابة كود React',
        category: 'تطوير',
        content: 'اكتب لي مكون React باستخدام TypeScript يقوم بـ [الوصف]. يجب أن يكون المكون نظيفاً وقابلاً لإعادة الاستخدام مع استخدام Hooks.',
        tags: ['React', 'TypeScript', 'مكونات'],
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-prompt-2',
        title: 'مراجعة الكود',
        category: 'تطوير',
        content: 'راجع الكود التالي وأخبرني بأي مشاكل محتملة أو تحسينات ممكنة من حيث الأداء والأمان وقابلية الصيانة:\n\n[الصق الكود هنا]',
        tags: ['مراجعة', 'أداء', 'أمان'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-prompt-3',
        title: 'كتابة اختبارات',
        category: 'اختبار',
        content: 'اكتب اختبارات شاملة (unit tests + integration tests) للكود التالي باستخدام Jest و React Testing Library. غطّ جميع الحالات المحتملة.',
        tags: ['اختبار', 'Jest', 'Testing'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-prompt-4',
        title: 'تحسين SEO',
        category: 'تسويق',
        content: 'حلل هذه الصفحة وقم بتحسين SEO لها. اقترح: علامات meta، بنية headings، alt text للصور، structured data، وتحسين سرعة التحميل.',
        tags: ['SEO', 'تسويق', 'تحسين'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-prompt-5',
        title: 'توصيف قاعدة بيانات',
        category: 'قواعد بيانات',
        content: 'صمم لي مخطط قاعدة بيانات Prisma لتطبيق [نوع التطبيق]. حدد النماذج والعلاقات والفهارس مع شرح كل اختيار.',
        tags: ['Prisma', 'قاعدة بيانات', 'تصميم'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-prompt-6',
        title: 'كتابة توثيق API',
        category: 'تطوير',
        content: 'اكتب توثيقاً شاملاً لهذه الواجهة البرمجية يتضمن: وصف كل endpoint، المعاملات المطلوبة، أمثلة على الطلبات والاستجابات، أكواد الخطأ المحتملة.',
        tags: ['API', 'توثيق', 'REST'],
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
    ],

    // ────────────────────── Projects (empty array) ──────────────────────
    projects: [],

    // ────────────────────── Code Snippets (5 items) ──────────────────────
    codes: [
      {
        id: 'seed-code-1',
        title: 'fetch API مخصصة',
        language: 'JavaScript',
        code: `async function customFetch(url, options = {}) {
  const {
    timeout = 10000,
    retries = 3,
    headers = {},
    ...fetchOptions
  } = options;

  let lastError;

  for (let attempt = 0; attempt < retries; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const error = new Error(\`HTTP Error: \${response.status} \${response.statusText}\`);
        error.status = response.status;
        throw error;
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeoutId);

      if (error.name === 'AbortError') {
        lastError = new Error(\`Request timeout after \${timeout}ms\`);
      } else {
        lastError = error;
      }

      if (attempt < retries - 1) {
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}

// Usage:
// const data = await customFetch('/api/users', { method: 'GET', timeout: 5000, retries: 2 });`,
        description: 'غلاف مخصص لواجهة fetch مع معالجة الأخطاء وtimeout وإعادة المحاولة',
        tags: ['JavaScript', 'API', 'fetch'],
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-code-2',
        title: 'Hook useForm',
        language: 'TypeScript',
        code: `import { useState, useCallback } from 'react';

interface UseFormOptions<T> {
  initialValues: T;
  validate?: (values: T) => Partial<Record<keyof T, string>>;
  onSubmit: (values: T) => void | Promise<void>;
}

interface UseFormReturn<T> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  isSubmitting: boolean;
  handleChange: (field: keyof T, value: T[keyof T]) => void;
  handleSubmit: () => Promise<void>;
  reset: () => void;
}

function useForm<T extends Record<string, unknown>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback(
    (field: keyof T, value: T[keyof T]) => {
      setValues(prev => ({ ...prev, [field]: value }));
      setErrors(prev => ({ ...prev, [field]: undefined }));
    },
    []
  );

  const handleSubmit = useCallback(async () => {
    if (validate) {
      const validationErrors = validate(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [values, validate, onSubmit]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  return { values, errors, isSubmitting, handleChange, handleSubmit, reset };
}

// Usage:
// const { values, errors, handleChange, handleSubmit } = useForm({
//   initialValues: { email: '', password: '' },
//   validate: (v) => ({
//     email: v.email.includes('@') ? undefined : 'بريد إلكتروني غير صالح',
//   }),
//   onSubmit: async (v) => { await login(v); },
// });`,
        description: 'Hook مخصص لإدارة النماذج مع التحقق والمعالجة',
        tags: ['React', 'Hook', 'TypeScript'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-code-3',
        title: 'debounce function',
        language: 'TypeScript',
        code: `function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const debounced = (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func(...args);
      timeoutId = null;
    }, delay);
  };

  debounced.cancel = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  return debounced;
}

// Usage:
// const handleSearch = debounce((query: string) => {
//   console.log('Searching for:', query);
//   fetchResults(query);
// }, 300);

// To cancel pending call:
// handleSearch.cancel();`,
        description: 'دالة debounce عامة لتحسين الأداء',
        tags: ['JavaScript', 'أداء', 'utility'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-code-4',
        title: 'CSS Grid Layout',
        language: 'CSS',
        code: `/* Responsive Grid Layout */
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  grid-template-rows: auto;
  gap: 1.5rem;
  padding: 1.5rem;
  width: 100%;
}

.grid-item {
  background-color: var(--card);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.grid-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* Dashboard Layout */
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    "stats"
    "main"
    "sidebar";
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 2fr 1fr;
    grid-template-areas:
      "stats stats"
      "main sidebar";
  }
}

@media (min-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr 2fr 1fr;
    grid-template-areas:
      "stats main sidebar";
  }
}

.stats-area { grid-area: stats; }
.main-area  { grid-area: main; }
.side-area  { grid-area: sidebar; }`,
        description: 'قوالب CSS Grid متجاوبة للتخطيط العام ولوحة التحكم',
        tags: ['CSS', 'Grid', 'responsive'],
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-code-5',
        title: 'Next.js Middleware',
        language: 'TypeScript',
        code: `import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedRoutes = ['/dashboard', '/settings', '/profile'];
const publicRoutes = ['/login', '/register', '/'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route is protected
  const isProtected = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  if (!isProtected) {
    return NextResponse.next();
  }

  // Get auth token from cookies
  const token = request.cookies.get('auth-token')?.value;

  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Optionally verify token here (JWT verification)
  // For production, verify with your auth service

  // Add security headers
  const response = NextResponse.next();
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|icons).*)'],
};`,
        description: 'وسيط Next.js للمصادقة وحماية المسارات',
        tags: ['Next.js', 'Middleware', 'أمان'],
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
    ],

    // ────────────────────── Files (empty array) ──────────────────────
    files: [],

    // ────────────────────── Tips (8 items) ──────────────────────
    tips: [
      {
        id: 'seed-tip-1',
        title: 'استخدم اختصارات لوحة المفاتيح',
        content: 'تعلم اختصارات VS Code مثل Ctrl+D لاختيار الكلمة التالية، Ctrl+Shift+P لفتح الأوامر، و Alt+↑↓ لتحريك الأسطر.',
        category: 'إنتاجية',
        icon: 'Keyboard',
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tip-2',
        title: 'اكتب كوداً نظيفاً من البداية',
        content: 'اتبع مبادئ SOLID و Clean Code. سمّ المتغيرات بأسماء واضحة، وقسّم الدوال الكبيرة إلى أجزاء صغيرة، وأضف تعليقات فقط عند الحاجة.',
        category: 'كتابة كود',
        icon: 'Code',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tip-3',
        title: 'استخدم Git بشكل صحيح',
        content: 'اعتمد على branching strategy مثل Git Flow. اكتب رسائل commit واضحة، واستخدم .gitignore لتجاهل الملفات غير المهمة.',
        category: 'إنتاجية',
        icon: 'GitBranch',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tip-4',
        title: 'اختبر كودك دائماً',
        content: 'اكتب الاختبارات قبل أو أثناء الكتابة. استخدم Jest للوحدات و Cypress للتكامل. لا تتجاوز نسبة تغطية 80%.',
        category: 'كتابة كود',
        icon: 'TestTube',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tip-5',
        title: 'حسّن أداء تطبيقك',
        content: 'استخدم React.memo للعناصر الثابتة، useMemo وuseCallback للحسابات الثقيلة. استخدم.lazy للتحميل المتأخر للمكونات.',
        category: 'أداء',
        icon: 'Zap',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tip-6',
        title: 'احمِ تطبيقك',
        content: 'تحقق دائماً من مدخلات المستخدم. استخدم HTTPS، وsanitize البيانات، واعتمد على مصادقة JWT. لا تخزن بيانات حساسة في localStorage.',
        category: 'أمان',
        icon: 'Shield',
        isFavorite: true,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tip-7',
        title: 'خطط قبل أن تبدأ',
        content: 'قبل كتابة أي كود، حدد المتطلبات وصمم الهيكل. ارسم wireframes وحدد قاعدة البيانات. التخطيط يوفر وقتاً كثيراً.',
        category: 'إنتاجية',
        icon: 'Layout',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
      {
        id: 'seed-tip-8',
        title: 'تعلم من الآخرين',
        content: 'اقرأ كود المشاريع المفتوحة المصدر. شارك في مجتمعات المطورين. راجع pull requests واطلب مراجعة كودك من زملائك.',
        category: 'تعلم',
        icon: 'Users',
        isFavorite: false,
        createdAt: DATE,
        updatedAt: DATE,
      },
    ],
  };
}
