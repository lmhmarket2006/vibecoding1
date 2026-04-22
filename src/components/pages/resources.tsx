'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  Code2,
  GraduationCap,
  Plug,
  ExternalLink,
  Sparkles,
  BookOpen,
  GitBranch,
  Globe,
  Search,
  FileCode,
  Layout,
  CreditCard,
  MessageCircle,
  Box,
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
  gradientIcon: string;
  resources: Resource[];
}

const resourceCategories: ResourceCategory[] = [
  {
    id: 'ai-frameworks',
    title: 'أطر عمل الذكاء الاصطناعي',
    description: 'أشهر أطر وأدوات الذكاء الاصطناعي للمطورين',
    icon: <Brain className="h-5 w-5" />,
    gradientIcon: 'from-purple-500/20 to-purple-500/5 text-purple-400',
    resources: [
      {
        name: 'OpenAI API',
        description: 'واجهة برمجة GPT و DALL-E و Whisper',
        url: 'https://platform.openai.com',
        icon: <Sparkles className="h-4 w-4" />,
      },
      {
        name: 'Hugging Face',
        description: 'منصة النماذج المفتوحة المصدر',
        url: 'https://huggingface.co',
        icon: <Box className="h-4 w-4" />,
      },
      {
        name: 'LangChain',
        description: 'إطار بناء تطبيقات LLM',
        url: 'https://langchain.com',
        icon: <Globe className="h-4 w-4" />,
      },
      {
        name: 'TensorFlow',
        description: 'مكتبة التعلم العميق من Google',
        url: 'https://tensorflow.org',
        icon: <Brain className="h-4 w-4" />,
      },
      {
        name: 'Stable Diffusion',
        description: 'نماذج توليد الصور',
        url: 'https://stability.ai',
        icon: <FileCode className="h-4 w-4" />,
      },
    ],
  },
  {
    id: 'dev-tools',
    title: 'أدوات التطوير',
    description: 'أدوات ضرورية لتحسين سير عمل التطوير',
    icon: <Code2 className="h-5 w-5" />,
    gradientIcon: 'from-emerald-500/20 to-emerald-500/5 text-emerald-400',
    resources: [
      {
        name: 'GitHub',
        description: 'إدارة الكود المصدري والتعاون',
        url: 'https://github.com',
        icon: <GitBranch className="h-4 w-4" />,
      },
      {
        name: 'VS Code',
        description: 'أفضل محرر أكواد',
        url: 'https://code.visualstudio.com',
        icon: <Code2 className="h-4 w-4" />,
      },
      {
        name: 'Stack Overflow',
        description: 'أكبر مجتمع أسئلة وأجوبة',
        url: 'https://stackoverflow.com',
        icon: <MessageCircle className="h-4 w-4" />,
      },
      {
        name: 'MDN Web Docs',
        description: 'التوثيق الرسمي للويب',
        url: 'https://developer.mozilla.org',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: 'Can I Use',
        description: 'توافقية المتصفحات',
        url: 'https://caniuse.com',
        icon: <Search className="h-4 w-4" />,
      },
      {
        name: 'npm',
        description: 'مدير حزم Node.js',
        url: 'https://npmjs.com',
        icon: <Box className="h-4 w-4" />,
      },
    ],
  },
  {
    id: 'learning',
    title: 'مصادر تعلم',
    description: 'موارد ومنصات للتعلم والتطوير المستمر',
    icon: <GraduationCap className="h-5 w-5" />,
    gradientIcon: 'from-amber-500/20 to-amber-500/5 text-amber-400',
    resources: [
      {
        name: 'freeCodeCamp',
        description: 'تعلم البرمجة مجاناً',
        url: 'https://freecodecamp.org',
        icon: <Layout className="h-4 w-4" />,
      },
      {
        name: 'Frontend Mentor',
        description: 'مشاريع تدريبية للواجهات',
        url: 'https://frontendmentor.io',
        icon: <Code2 className="h-4 w-4" />,
      },
      {
        name: 'JavaScript.info',
        description: 'تعلم JavaScript بالتفصيل',
        url: 'https://javascript.info',
        icon: <FileCode className="h-4 w-4" />,
      },
      {
        name: 'CSS-Tricks',
        description: 'نصائح وأكواد CSS',
        url: 'https://css-tricks.com',
        icon: <Layout className="h-4 w-4" />,
      },
      {
        name: 'Roadmap.sh',
        description: 'خرائط تعلم شاملة',
        url: 'https://roadmap.sh',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: 'YouTube Traversy Media',
        description: 'دورات مجانية',
        url: 'https://youtube.com/traversymedia',
        icon: <Globe className="h-4 w-4" />,
      },
    ],
  },
  {
    id: 'apis',
    title: 'واجهات برمجة',
    description: 'APIs مفيدة لبناء تطبيقات قوية ومتطورة',
    icon: <Plug className="h-5 w-5" />,
    gradientIcon: 'from-sky-500/20 to-sky-500/5 text-sky-400',
    resources: [
      {
        name: 'RapidAPI',
        description: 'سوق واجهات برمجة',
        url: 'https://rapidapi.com',
        icon: <Plug className="h-4 w-4" />,
      },
      {
        name: 'REST API Tutorial',
        description: 'تعلم REST APIs',
        url: 'https://restfulapi.net',
        icon: <BookOpen className="h-4 w-4" />,
      },
      {
        name: 'Postman Learning',
        description: 'تعلم اختبار APIs',
        url: 'https://learning.postman.com',
        icon: <Search className="h-4 w-4" />,
      },
      {
        name: 'GraphQL',
        description: 'بديل REST للبيانات',
        url: 'https://graphql.org',
        icon: <Globe className="h-4 w-4" />,
      },
      {
        name: 'Stripe API',
        description: 'واجهة الدفع',
        url: 'https://stripe.com/docs/api',
        icon: <CreditCard className="h-4 w-4" />,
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
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <div className="flex items-center justify-center rounded-xl p-2 bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          المصادر والموارد
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          مجموعة مختارة من أفضل الموارد والأدوات لمطوري الويب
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
            {/* Category Header with decorative lines */}
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              <div className="flex items-center gap-2">
                <div className={`flex items-center justify-center rounded-lg p-1.5 bg-gradient-to-br ${category.gradientIcon}`}>
                  {category.icon}
                </div>
                <div>
                  <h2 className="text-sm font-semibold">{category.title}</h2>
                  <p className="text-xs text-muted-foreground">{category.description}</p>
                </div>
              </div>
              <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {category.resources.map((resource) => (
                <motion.a
                  key={resource.url}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card premium-border rounded-xl p-4 block hover-lift"
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-shrink-0">
                      <span className="text-muted-foreground">
                        {resource.icon}
                      </span>
                      <h3 className="font-semibold text-sm">
                        {resource.name}
                      </h3>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground/50 flex-shrink-0" />
                  </div>
                  <p className="text-muted-foreground text-xs mt-2 leading-relaxed">
                    {resource.description}
                  </p>
                  <div className="mt-3">
                    <Badge
                      variant="secondary"
                      className="text-[10px] px-2 py-0.5"
                    >
                      {category.title}
                    </Badge>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.section>
        ))}
      </motion.div>
    </div>
  );
}
