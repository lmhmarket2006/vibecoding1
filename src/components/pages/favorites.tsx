'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Wrench,
  MessageSquareText,
  StickyNote,
  FolderKanban,
  Code2,
  Lightbulb,
} from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import type { PageView } from '@/types';
import { Badge } from '@/components/ui/badge';

interface FavoriteUnifiedItem {
  id: string;
  type: 'tool' | 'note' | 'prompt' | 'project' | 'code' | 'tip';
  title: string;
  description: string;
  tags: string[];
  detailPage: PageView;
}

const TYPE_CONFIG: Record<
  string,
  { label: string; icon: React.ReactNode; badgeClass: string; gradientIcon: string }
> = {
  tool: {
    label: 'أداة',
    icon: <Wrench className="h-3.5 w-3.5" />,
    badgeClass: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
    gradientIcon: 'from-purple-500/20 to-purple-500/5 text-purple-400',
  },
  note: {
    label: 'ملاحظة',
    icon: <StickyNote className="h-3.5 w-3.5" />,
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    gradientIcon: 'from-emerald-500/20 to-emerald-500/5 text-emerald-400',
  },
  prompt: {
    label: 'مطالبة',
    icon: <MessageSquareText className="h-3.5 w-3.5" />,
    badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    gradientIcon: 'from-amber-500/20 to-amber-500/5 text-amber-400',
  },
  project: {
    label: 'مشروع',
    icon: <FolderKanban className="h-3.5 w-3.5" />,
    badgeClass: 'bg-sky-500/15 text-sky-400 border-sky-500/20',
    gradientIcon: 'from-sky-500/20 to-sky-500/5 text-sky-400',
  },
  code: {
    label: 'كود',
    icon: <Code2 className="h-3.5 w-3.5" />,
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    gradientIcon: 'from-emerald-500/20 to-emerald-500/5 text-emerald-400',
  },
  tip: {
    label: 'نصيحة',
    icon: <Lightbulb className="h-3.5 w-3.5" />,
    badgeClass: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    gradientIcon: 'from-amber-500/20 to-amber-500/5 text-amber-400',
  },
};

export function FavoritesPage() {
  const { tools, notes, prompts, projects, codes, tips, navigateTo } = useAppStore();

  const favorites = useMemo<FavoriteUnifiedItem[]>(() => {
    const items: FavoriteUnifiedItem[] = [];

    tools
      .filter((t) => t.isFavorite)
      .forEach((t) =>
        items.push({
          id: t.id,
          type: 'tool',
          title: t.name,
          description: t.description,
          tags: t.tags,
          detailPage: 'tool-detail',
        })
      );

    notes
      .filter((n) => n.isFavorite)
      .forEach((n) =>
        items.push({
          id: n.id,
          type: 'note',
          title: n.title,
          description: n.content,
          tags: n.tags,
          detailPage: 'note-detail',
        })
      );

    prompts
      .filter((p) => p.isFavorite)
      .forEach((p) =>
        items.push({
          id: p.id,
          type: 'prompt',
          title: p.title,
          description: p.content,
          tags: p.tags,
          detailPage: 'prompt-detail',
        })
      );

    projects
      .filter((p) => p.isFavorite)
      .forEach((p) =>
        items.push({
          id: p.id,
          type: 'project',
          title: p.name,
          description: p.description,
          tags: [],
          detailPage: 'project-detail',
        })
      );

    codes
      .filter((c) => c.isFavorite)
      .forEach((c) =>
        items.push({
          id: c.id,
          type: 'code',
          title: c.title,
          description: c.description,
          tags: c.tags,
          detailPage: 'code-detail',
        })
      );

    tips
      .filter((t) => t.isFavorite)
      .forEach((t) =>
        items.push({
          id: t.id,
          type: 'tip',
          title: t.title,
          description: t.content.slice(0, 100),
          tags: [],
          detailPage: 'tip-detail',
        })
      );

    // Sort by type grouping: tools, notes, prompts, projects, codes, tips
    const typeOrder = { tool: 0, note: 1, prompt: 2, project: 3, code: 4, tip: 5 };
    items.sort((a, b) => typeOrder[a.type] - typeOrder[b.type]);

    return items;
  }, [tools, notes, prompts, projects, codes, tips]);

  // Group by type for section headers
  const grouped = useMemo(() => {
    const groups: Record<string, FavoriteUnifiedItem[]> = {};
    favorites.forEach((item) => {
      if (!groups[item.type]) {
        groups[item.type] = [];
      }
      groups[item.type].push(item);
    });
    return groups;
  }, [favorites]);

  return (
    <div className="page-transition space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <div className="flex items-center justify-center rounded-xl p-2 bg-amber-500/10">
            <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
          </div>
          المفضلات
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          جميع العناصر المفضلة من أدوات ومطالبات وملاحظات ومشاريع وأكواد ونصائح
        </p>
      </div>

      {/* Favorites Content */}
      <AnimatePresence mode="popLayout">
        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="rounded-2xl bg-muted/30 p-4 mb-4">
              <Star className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <p className="text-lg text-muted-foreground font-medium">
              لا توجد عناصر مفضلة بعد
            </p>
            <p className="text-sm text-muted-foreground/60 mt-1">
              أضف عناصر للمفضلة بالنقر على أيقونة النجمة
            </p>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {Object.entries(grouped).map(([type, items]) => {
              const config = TYPE_CONFIG[type];
              if (!config) return null;

              return (
                <motion.div
                  key={type}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Section Header with decorative lines */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center justify-center rounded-lg p-1.5 bg-gradient-to-br ${config.gradientIcon}`}>
                        {config.icon}
                      </div>
                      <h2 className="text-sm font-semibold text-muted-foreground">
                        {config.label}
                      </h2>
                      <Badge variant="secondary" className="text-xs">
                        {items.length}
                      </Badge>
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-l from-border to-transparent" />
                  </div>

                  {/* Items Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.type}-${item.id}`}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div
                          className="glass-card premium-border rounded-xl p-4 h-full flex flex-col gap-3 cursor-pointer hover-lift"
                          onClick={() =>
                            navigateTo(item.detailPage, item.id)
                          }
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-sm truncate flex-1">
                              {item.title}
                            </h3>
                            <Badge
                              variant="outline"
                              className={`text-xs flex-shrink-0 ${config.badgeClass}`}
                            >
                              {config.icon}
                              {config.label}
                            </Badge>
                          </div>

                          {item.description && (
                            <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                          )}

                          {item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-auto">
                              {item.tags.slice(0, 3).map((tag) => (
                                <span key={tag} className="tag-badge">
                                  {tag}
                                </span>
                              ))}
                              {item.tags.length > 3 && (
                                <span className="tag-badge">
                                  +{item.tags.length - 3}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
