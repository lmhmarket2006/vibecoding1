'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  GraduationCap,
  Plug,
  ExternalLink,
  Sparkles,
  Cpu,
  Database,
  Palette,
  GitBranch,
  Server,
  BookOpen,
  Globe,
  Layers,
  Workflow,
  Zap,
  BarChart3,
  MessageCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Resource {
  name: string;
  description: string;
  url: string;
  icon?: React.ReactNode;
}

interface ResourceCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  resources: Resource[];
}

const resourceCategories: ResourceCategory[] = [
  {
    id: 'ai-frameworks',
    title: 'أطر عمل الذكاء الاصطناعي',
    description: 'أشهر أطر وأدوات الذكاء الاصطناعي للمطورين',
    icon: <Brain className="h-5 w-5" />,
    resources: [
      {
        name: 'LangChain',
        description:
          'إطار عمل لبناء تطبيقات مع نماذج اللغة الكبيرة (LLMs)',
        url: 'https://langchain.com',
        icon: <Layers className="h-4 w-4" />,
      },
      {
        name: 'LlamaIndex',
        description: 'إطار عمل لربط البيانات المخصصة مع نماذج اللغة',
        url: 'https://llamaindex.ai',
        icon: <Database className="h-4 w-4" />,
      },
      {
        name: 'OpenAI API',
        description: 'واجهة برمجة تطبيقات OpenAI للوصول إلى GPT وDALL-E',
        url: 'https://platform.openai.com',
        icon: <Sparkles className="h-4 w-4" />,
      },
      {
        name: 'Hugging Face',
        description: 'منصة لتبادل النماذج ومجموعات البيانات المفتوحة',
        url: 'https://huggingface.co',
        icon: <Cpu className="h-4 w-4" />,
      },
      {
        name: 'Vercel AI SDK',
        description: 'مجموعة أدوات لبناء تطبيقات ذكاء اصطناعي مع Next.js',
        url: 'https://sdk.vercel.ai',
        icon: <Zap className="h-4 w-4" />,
      },
      {
        name: 'AutoGen',
        description: 'إطار عمل من مايكروسوفت لبناء وكلاء ذكاء اصطناعي متعددين',
        url: 'https://github.com/microsoft/autogen',
        icon: <Workflow className="h-4 w-4" />,
      },
    ],
  },
  {
    id: 'dev-tools',
    title: 'أدوات التطوير',
    description: 'أدوات ضرورية لتحسين سير عمل التطوير',
    icon: <Code2 className="h-5 w-5" />,
    resources: [
      {
        name: 'GitHub Copilot',
        description:
          'مساعد برمجي ذكي يعمل داخل المحرر لتوليد الكود تلقائياً',
        url: 'https://github.com/features/copilot',
        icon: <Sparkles className="h-4 w-4" />,
      },
      {
        name: 'Cursor',
        description: 'محرر كود ذكي مدعوم بالذكاء الاصطناعي مبني على VS Code',
        url: 'https://cursor.sh',
        icon: <Code2 className="h-4 w-4" />,
      },
      {
        name: 'Vercel',
        description: 'منصة لاستضافة ونشر تطبيقات الويب بسهولة',
        url: 'https://vercel.com',
        icon: <Globe className="h-4 w-4" />,
      },
      {
        name: 'Supabase',
        description: 'بديل مفتوح المصدر لـ Firebase مع قاعدة بيانات PostgreSQL',
        url: 'https://supabase.com',
        icon: <Database className="h-4 w-4" />,
      },
      {
        name: 'Prisma',
        description: 'ORM حديث لقواعد البيانات يدعم TypeScript',
        url: 'https://prisma.io',
        icon: <Layers className="h-4 w-4" />,
      },
      {
        name: 'Framer Motion',
        description: 'مكتبة حركات وأنيميشن لـ React',
        url: 'https://www.framer.com/motion/',
        icon: <Palette className="h-4 w-4" />,
      },
      {
        name: 'shadcn/ui',
        description: 'مجموعة مكونات UI قابلة لإعادة الاستخدام مبنية على Radix',
        url: 'https://ui.shadcn.com',
        icon: <Palette className="h-4 w-4" />,
      },
      {
        name: 'Tailwind CSS',
        description: 'إطار عمل CSS للأدوات المبني على فلسفة utility-first',
        url: 'https://tailwindcss.com',
        icon: <Palette className="h-4 w-4" />,
      },
    ],
  },
  {
    id: 'learning',
    title: 'مصادر تعلم',
    description: 'موارد ومنصات للتعلم والتطوير المستمر',
    icon: <GraduationCap className="h-5 w-5" />,
    resources: [
      {
        name: 'DeepLearning.AI',
        description: 'دورات تعليمية في الذكاء الاصطناعي من أندرو نغ',
        url: 'https://www.deeplearning.ai',
        icon: <GraduationCap className="h-4 w-4" />,
      },
      {
        name: 'Fast.ai',
        description: 'دورة مجانية وعملية لتعلم التعلم العميق',
        url: 'https://fast.ai',
        icon: <Zap className="h-4 w-4" />,
      },
      {
        name: 'Prompt Engineering Guide',
        description: 'دليل شامل لهندسة المطالبات لتطبيقات الذكاء الاصطناعي',
        url: 'https://www.promptingguide.ai',
        icon: <MessageCircle className="h-4 w-4" />,
      },
      {
        name: 'Next.js Documentation',
        description: 'التوثيق الرسمي لإطار عمل Next.js',
        url: 'https://nextjs.org/docs',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: 'MDN Web Docs',
        description: 'التوثيق الشامل لتقنيات الويب من Mozilla',
        url: 'https://developer.mozilla.org',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: 'arXiv',
        description: 'أرشيف أوراق البحث العلمي في مجال الحوسبة والذكاء الاصطناعي',
        url: 'https://arxiv.org',
        icon: <BarChart3 className="h-4 w-4" />,
      },
    ],
  },
  {
    id: 'apis',
    title: 'واجهات برمجة',
    description: 'APIs مفيدة لبناء تطبيقات ذكية ومتطورة',
    icon: <Plug className="h-5 w-5" />,
    resources: [
      {
        name: 'Google AI Studio',
        description: 'منصة Google للتجربة مع نماذج Gemini',
        url: 'https://makersuite.google.com',
        icon: <Sparkles className="h-4 w-4" />,
      },
      {
        name: 'Anthropic API',
        description: 'واجهة برمجة Claude من شركة Anthropic',
        url: 'https://anthropic.com/api',
        icon: <Cpu className="h-4 w-4" />,
      },
      {
        name: 'Replicate',
        description: 'منصة لتشغيل النماذج مفتوحة المصدر عبر API',
        url: 'https://replicate.com',
        icon: <Server className="h-4 w-4" />,
      },
      {
        name: 'Pinecone',
        description: 'قاعدة بيانات متجهات للبحث الدلالي والتطبيقات الذكية',
        url: 'https://pinecone.io',
        icon: <Database className="h-4 w-4" />,
      },
      {
        name: 'Stripe',
        description: 'واجهة برمجة للمدفوعات الإلكترونية عبر الإنترنت',
        url: 'https://stripe.com',
        icon: <Workflow className="h-4 w-4" />,
      },
      {
        name: 'Resend',
        description: 'خدمة إرسال البريد الإلكتروني للمطورين',
        url: 'https://resend.com',
        icon: <MessageCircle className="h-4 w-4" />,
      },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ResourcesPage() {
  return (
    <div className="page-transition space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          المصادر والموارد
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          مجموعة مختارة من أفضل الموارد والأدوات لمطوري الذكاء الاصطناعي
        </p>
      </div>

      {/* Resource Categories */}
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {resourceCategories.map((category) => (
          <motion.section key={category.id} variants={itemVariants}>
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-primary">{category.icon}</span>
                <h2 className="text-lg font-semibold">{category.title}</h2>
              </div>
              <p className="text-muted-foreground text-sm">
                {category.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {category.resources.map((resource) => (
                <a
                  key={resource.url}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-xl p-4 block hover:scale-[1.02] transition-transform"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-muted-foreground">
                        {resource.icon}
                      </span>
                      <h3 className="font-semibold text-sm">
                        {resource.name}
                      </h3>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                  <p className="text-muted-foreground text-xs mt-2 leading-relaxed">
                    {resource.description}
                  </p>
                </a>
              ))}
            </div>
          </motion.section>
        ))}
      </motion.div>
    </div>
  );
}
