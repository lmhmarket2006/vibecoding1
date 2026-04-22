'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Wrench,
  FileText,
  MessageSquare,
  FolderKanban,
  Star,
  Plus,
  Sparkles,
  Code2,
  FolderOpen,
  Lightbulb,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';
import type { PageView } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface RecentItem {
  id: string;
  title: string;
  description: string;
  type: 'tool' | 'note' | 'prompt' | 'project' | 'code' | 'tip';
  pageView: PageView;
  isFavorite: boolean;
  createdAt: string;
}

const typeColors = {
  tool: 'bg-chart-2/15 text-chart-2 border-chart-2/20',
  note: 'bg-chart-4/15 text-chart-4 border-chart-4/20',
  prompt: 'bg-chart-3/15 text-chart-3 border-chart-3/20',
  project: 'bg-chart-5/15 text-chart-5 border-chart-5/20',
  code: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/20',
  tip: 'bg-amber-500/15 text-amber-500 border-amber-500/20',
};

const typeLabels: Record<string, string> = {
  tool: 'أداة',
  note: 'ملاحظة',
  prompt: 'مطلب',
  project: 'مشروع',
  code: 'كود',
  tip: 'نصيحة',
};

const typeIcons: Record<string, React.ElementType> = {
  tool: Wrench,
  note: FileText,
  prompt: MessageSquare,
  project: FolderKanban,
  code: Code2,
  tip: Lightbulb,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
  },
};

function StatCard({
  label,
  count,
  icon: Icon,
  colorClass,
  glowClass,
}: {
  label: string;
  count: number;
  icon: React.ElementType;
  colorClass: string;
  glowClass: string;
}) {
  return (
    <motion.div variants={itemVariants}>
      <Card className="glass-card premium-border overflow-hidden relative group">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-1">{label}</p>
              <motion.p
                className="text-3xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                {count}
              </motion.p>
            </div>
            <div
              className={cn(
                'flex items-center justify-center rounded-xl p-3 bg-gradient-to-br transition-all duration-300 group-hover:scale-110',
                colorClass
              )}
            >
              <Icon className="h-6 w-6" />
            </div>
          </div>
        </CardContent>
        {/* Subtle glow */}
        <div
          className={cn(
            'absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500',
            glowClass
          )}
        />
      </Card>
    </motion.div>
  );
}

function RecentItemCard({
  item,
  onClick,
}: {
  item: RecentItem;
  onClick: () => void;
}) {
  const Icon = typeIcons[item.type];

  return (
    <motion.div variants={itemVariants}>
      <button
        onClick={onClick}
        className="w-full text-right glass-card premium-border rounded-xl p-4 flex items-start gap-3 transition-all duration-200 cursor-pointer group hover-lift"
      >
        <div
          className={cn(
            'flex items-center justify-center rounded-lg p-2 shrink-0 mt-0.5 transition-transform group-hover:scale-110',
            typeColors[item.type]
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium truncate group-hover:text-primary transition-colors">
              {item.title}
            </span>
            {item.isFavorite && (
              <Star className="h-3 w-3 text-amber-500 fill-amber-500 shrink-0" />
            )}
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {item.description || 'بدون وصف'}
          </p>
          <div className="mt-2">
            <Badge variant="outline" className={cn('text-[10px] px-1.5 py-0', typeColors[item.type])}>
              {typeLabels[item.type]}
            </Badge>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export function DashboardPage() {
  const {
    tools,
    notes,
    prompts,
    projects,
    codes,
    files,
    tips,
    navigateTo,
    setCurrentPage,
  } = useAppStore();

  const hasAnyData = tools.length > 0 || notes.length > 0 || prompts.length > 0 || projects.length > 0 || codes.length > 0 || files.length > 0 || tips.length > 0;

  // Collect all recent items
  const allRecentItems = useMemo<RecentItem[]>(() => {
    const items: RecentItem[] = [
      ...tools.map((t) => ({
        id: t.id,
        title: t.name,
        description: t.description,
        type: 'tool' as const,
        pageView: 'tool-detail' as PageView,
        isFavorite: t.isFavorite,
        createdAt: t.createdAt,
      })),
      ...notes.map((n) => ({
        id: n.id,
        title: n.title,
        description: n.content.slice(0, 100),
        type: 'note' as const,
        pageView: 'note-detail' as PageView,
        isFavorite: n.isFavorite,
        createdAt: n.createdAt,
      })),
      ...prompts.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.content.slice(0, 100),
        type: 'prompt' as const,
        pageView: 'prompt-detail' as PageView,
        isFavorite: p.isFavorite,
        createdAt: p.createdAt,
      })),
      ...projects.map((p) => ({
        id: p.id,
        title: p.name,
        description: p.description,
        type: 'project' as const,
        pageView: 'project-detail' as PageView,
        isFavorite: p.isFavorite,
        createdAt: p.createdAt,
      })),
      ...codes.map((c) => ({
        id: c.id, title: c.title, description: c.description,
        type: 'code' as const, pageView: 'code-detail' as PageView,
        isFavorite: c.isFavorite, createdAt: c.createdAt,
      })),
      ...tips.map((t) => ({
        id: t.id, title: t.title, description: t.content.slice(0, 100),
        type: 'tip' as const, pageView: 'tip-detail' as PageView,
        isFavorite: t.isFavorite, createdAt: t.createdAt,
      })),
    ];

    return items.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [tools, notes, prompts, projects, codes, tips]);

  // Favorites - last 4
  const recentFavorites = useMemo(() => {
    return allRecentItems.filter((item) => item.isFavorite).slice(0, 4);
  }, [allRecentItems]);

  // Recent items - last 6
  const recentItems = useMemo(() => {
    return allRecentItems.slice(0, 6);
  }, [allRecentItems]);

  // Empty state
  if (!hasAnyData) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <div className="rounded-2xl bg-primary/10 p-6">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              <Sparkles className="h-12 w-12 text-primary" />
            </motion.div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">مرحبًا بك في Dom Dom!</h2>
            <p className="text-muted-foreground max-w-md">
              نظامك الشخصي لإدارة الأدوات والأكواد والملاحظات والمطالبات والمشاريع. كل شيء في مكان واحد.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                onClick={() => setCurrentPage('tools')}
                className="gap-2 glass-card"
              >
                <Plus className="h-4 w-4" />
                إضافة أداة
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                onClick={() => setCurrentPage('notes')}
                className="gap-2 glass-card"
              >
                <Plus className="h-4 w-4" />
                ملاحظة جديدة
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                onClick={() => setCurrentPage('projects')}
                className="gap-2 glass-card"
              >
                <Plus className="h-4 w-4" />
                إضافة مشروع
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 max-w-5xl mx-auto"
    >
      {/* Page header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">لوحة التحكم</h2>
          <p className="text-sm text-muted-foreground mt-1">
            نظرة عامة على أدواتك وملاحظاتك ومشاريعك
          </p>
        </div>
      </motion.div>

      {/* Stats grid */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
      >
        <StatCard
          label="عدد الأدوات"
          count={tools.length}
          icon={Wrench}
          colorClass="bg-gradient-to-br from-chart-2/20 to-chart-2/5 text-chart-2"
          glowClass="bg-chart-2/30"
        />
        <StatCard
          label="الملاحظات"
          count={notes.length}
          icon={FileText}
          colorClass="bg-gradient-to-br from-chart-4/20 to-chart-4/5 text-chart-4"
          glowClass="bg-chart-4/30"
        />
        <StatCard
          label="المطالبات"
          count={prompts.length}
          icon={MessageSquare}
          colorClass="bg-gradient-to-br from-chart-3/20 to-chart-3/5 text-chart-3"
          glowClass="bg-chart-3/30"
        />
        <StatCard
          label="المشاريع"
          count={projects.length}
          icon={FolderKanban}
          colorClass="bg-gradient-to-br from-chart-5/20 to-chart-5/5 text-chart-5"
          glowClass="bg-chart-5/30"
        />
        <StatCard
          label="الأكواد"
          count={codes.length}
          icon={Code2}
          colorClass="bg-emerald-500/15 text-emerald-500"
          glowClass="bg-emerald-500/30"
        />
        <StatCard
          label="النصائح"
          count={tips.length}
          icon={Lightbulb}
          colorClass="bg-amber-500/15 text-amber-500"
          glowClass="bg-amber-500/30"
        />
      </motion.div>

      {/* Favorites section */}
      {recentFavorites.length > 0 && (
        <motion.section variants={itemVariants}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
            <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-500" />
              المفضلات الأخيرة
            </h3>
            <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {recentFavorites.map((item) => (
              <RecentItemCard
                key={`fav-${item.type}-${item.id}`}
                item={item}
                onClick={() => navigateTo(item.pageView, item.id)}
              />
            ))}
          </div>
        </motion.section>
      )}

      {/* Recent items section */}
      {recentItems.length > 0 && (
        <motion.section variants={itemVariants}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
            <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
              <FolderKanban className="h-4 w-4 text-primary" />
              العناصر الأخيرة
            </h3>
            <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentItems.map((item) => (
              <RecentItemCard
                key={`recent-${item.type}-${item.id}`}
                item={item}
                onClick={() => navigateTo(item.pageView, item.id)}
              />
            ))}
          </div>
        </motion.section>
      )}

      {/* Quick actions */}
      <motion.section variants={itemVariants}>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
            <Plus className="h-4 w-4 text-primary" />
            إجراءات سريعة
          </h3>
          <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex flex-wrap gap-4">
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                onClick={() => setCurrentPage('tools')}
                className="gap-2 glass-card"
              >
                <Wrench className="h-4 w-4" />
                إضافة أداة
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                onClick={() => setCurrentPage('notes')}
                className="gap-2 glass-card"
              >
                <FileText className="h-4 w-4" />
                ملاحظة جديدة
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                onClick={() => setCurrentPage('projects')}
                className="gap-2 glass-card"
              >
                <FolderKanban className="h-4 w-4" />
                إضافة مشروع
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                onClick={() => setCurrentPage('codes')}
                className="gap-2 glass-card"
              >
                <Code2 className="h-4 w-4" />
                كود جديد
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
