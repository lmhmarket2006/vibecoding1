'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search, Wrench, FileText, MessageSquare, FolderKanban, Code2, FolderOpen, Lightbulb, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';
import type { PageView } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'tool' | 'note' | 'prompt' | 'project' | 'code' | 'tip';
  pageView: PageView;
  typeLabel: string;
  typeIcon: React.ElementType;
}

const typeConfig = {
  tool: {
    label: 'أداة',
    icon: Wrench,
    badgeClass: 'bg-chart-2/15 text-chart-2 border-chart-2/20',
  },
  note: {
    label: 'ملاحظة',
    icon: FileText,
    badgeClass: 'bg-chart-4/15 text-chart-4 border-chart-4/20',
  },
  prompt: {
    label: 'مطلب',
    icon: MessageSquare,
    badgeClass: 'bg-chart-3/15 text-chart-3 border-chart-3/20',
  },
  project: {
    label: 'مشروع',
    icon: FolderKanban,
    badgeClass: 'bg-chart-5/15 text-chart-5 border-chart-5/20',
  },
  code: {
    label: 'كود',
    icon: Code2,
    badgeClass: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/20',
  },
  tip: {
    label: 'نصيحة',
    icon: Lightbulb,
    badgeClass: 'bg-amber-500/15 text-amber-500 border-amber-500/20',
  },
};

function ResultItem({
  result,
  onSelect,
}: {
  result: SearchResult;
  onSelect: (result: SearchResult) => void;
}) {
  const config = typeConfig[result.type];
  const Icon = config.icon;

  return (
    <button
      onClick={() => onSelect(result)}
      className="w-full flex items-start gap-3 rounded-xl p-3 mx-2 text-right transition-all duration-200 hover:bg-accent/40 hover:scale-[1.01] cursor-pointer"
    >
      <div
        className={cn(
          'flex items-center justify-center rounded-md p-1.5 shrink-0 mt-0.5',
          config.badgeClass
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-medium truncate">{result.title}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-1">
          {result.description}
        </p>
      </div>
    </button>
  );
}

function ResultGroup({
  groupLabel,
  results,
  onSelect,
}: {
  groupLabel: string;
  results: SearchResult[];
  onSelect: (result: SearchResult) => void;
}) {
  if (results.length === 0) return null;

  return (
    <div>
      <h3 className="text-xs font-semibold text-muted-foreground px-3 py-1.5">
        {groupLabel}
      </h3>
      <div className="flex flex-col gap-0.5">
        {results.map((result) => (
          <ResultItem key={`${result.type}-${result.id}`} result={result} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

export function SearchDialog() {
  const { searchOpen, setSearchOpen, tools, notes, prompts, projects, codes, tips, navigateTo } =
    useAppStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpenChange = (open: boolean) => {
    setSearchOpen(open);
    setQuery('');
  };

  // Focus input when dialog opens
  useEffect(() => {
    if (searchOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
  }, [searchOpen]);

  // Build searchable index
  const results = useMemo(() => {
    if (!query.trim()) {
      // When no query, return recent items (last 2 of each type)
      const allItems: SearchResult[] = [
        ...tools.slice(0, 2).map((t) => ({
          id: t.id,
          title: t.name,
          description: t.description,
          type: 'tool' as const,
          pageView: 'tool-detail' as PageView,
          typeLabel: typeConfig.tool.label,
          typeIcon: typeConfig.tool.icon,
        })),
        ...notes.slice(0, 2).map((n) => ({
          id: n.id,
          title: n.title,
          description: n.content.slice(0, 100),
          type: 'note' as const,
          pageView: 'note-detail' as PageView,
          typeLabel: typeConfig.note.label,
          typeIcon: typeConfig.note.icon,
        })),
        ...prompts.slice(0, 2).map((p) => ({
          id: p.id,
          title: p.title,
          description: p.content.slice(0, 100),
          type: 'prompt' as const,
          pageView: 'prompt-detail' as PageView,
          typeLabel: typeConfig.prompt.label,
          typeIcon: typeConfig.prompt.icon,
        })),
        ...projects.slice(0, 2).map((p) => ({
          id: p.id,
          title: p.name,
          description: p.description,
          type: 'project' as const,
          pageView: 'project-detail' as PageView,
          typeLabel: typeConfig.project.label,
          typeIcon: typeConfig.project.icon,
        })),
        ...codes.slice(0, 2).map((c) => ({
          id: c.id, title: c.title, description: c.description,
          type: 'code' as const, pageView: 'code-detail' as PageView,
          typeLabel: typeConfig.code.label, typeIcon: typeConfig.code.icon,
        })),
        ...tips.slice(0, 2).map((t) => ({
          id: t.id, title: t.title, description: t.content.slice(0, 100),
          type: 'tip' as const, pageView: 'tip-detail' as PageView,
          typeLabel: typeConfig.tip.label, typeIcon: typeConfig.tip.icon,
        })),
      ];
      return allItems.slice(0, 8);
    }

    const q = query.toLowerCase().trim();

    const toolResults: SearchResult[] = tools
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      )
      .map((t) => ({
        id: t.id,
        title: t.name,
        description: t.description,
        type: 'tool' as const,
        pageView: 'tool-detail' as PageView,
        typeLabel: typeConfig.tool.label,
        typeIcon: typeConfig.tool.icon,
      }));

    const noteResults: SearchResult[] = notes
      .filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q) ||
          n.tags.some((tag) => tag.toLowerCase().includes(q))
      )
      .map((n) => ({
        id: n.id,
        title: n.title,
        description: n.content.slice(0, 100),
        type: 'note' as const,
        pageView: 'note-detail' as PageView,
        typeLabel: typeConfig.note.label,
        typeIcon: typeConfig.note.icon,
      }));

    const promptResults: SearchResult[] = prompts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      )
      .map((p) => ({
        id: p.id,
        title: p.title,
        description: p.content.slice(0, 100),
        type: 'prompt' as const,
        pageView: 'prompt-detail' as PageView,
        typeLabel: typeConfig.prompt.label,
        typeIcon: typeConfig.prompt.icon,
      }));

    const projectResults: SearchResult[] = projects
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.status.toLowerCase().includes(q) ||
          p.tools.some((tool) => tool.toLowerCase().includes(q))
      )
      .map((p) => ({
        id: p.id,
        title: p.name,
        description: p.description,
        type: 'project' as const,
        pageView: 'project-detail' as PageView,
        typeLabel: typeConfig.project.label,
        typeIcon: typeConfig.project.icon,
      }));

    const codeResults: SearchResult[] = codes
      .filter((c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.language.toLowerCase().includes(q) || c.tags.some((tag) => tag.toLowerCase().includes(q)))
      .map((c) => ({ id: c.id, title: c.title, description: c.description, type: 'code' as const, pageView: 'code-detail' as PageView, typeLabel: typeConfig.code.label, typeIcon: typeConfig.code.icon }));

    const tipResults: SearchResult[] = tips
      .filter((t) => t.title.toLowerCase().includes(q) || t.content.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
      .map((t) => ({ id: t.id, title: t.title, description: t.content.slice(0, 100), type: 'tip' as const, pageView: 'tip-detail' as PageView, typeLabel: typeConfig.tip.label, typeIcon: typeConfig.tip.icon }));

    return [...toolResults, ...noteResults, ...promptResults, ...projectResults, ...codeResults, ...tipResults].slice(
      0,
      20
    );
  }, [query, tools, notes, prompts, projects, codes, tips]);

  const groupedResults = useMemo(() => {
    const groups: { label: string; items: SearchResult[] }[] = [];

    const toolItems = results.filter((r) => r.type === 'tool');
    const noteItems = results.filter((r) => r.type === 'note');
    const promptItems = results.filter((r) => r.type === 'prompt');
    const projectItems = results.filter((r) => r.type === 'project');
    const codeItems = results.filter((r) => r.type === 'code');
    const tipItems = results.filter((r) => r.type === 'tip');

    if (toolItems.length > 0) groups.push({ label: 'الأدوات', items: toolItems });
    if (noteItems.length > 0) groups.push({ label: 'الملاحظات', items: noteItems });
    if (promptItems.length > 0) groups.push({ label: 'المطالبات', items: promptItems });
    if (projectItems.length > 0) groups.push({ label: 'المشاريع', items: projectItems });
    if (codeItems.length > 0) groups.push({ label: 'الأكواد', items: codeItems });
    if (tipItems.length > 0) groups.push({ label: 'النصائح', items: tipItems });

    return groups;
  }, [results]);

  const handleSelect = (result: SearchResult) => {
    navigateTo(result.pageView, result.id);
    setSearchOpen(false);
    setQuery('');
  };

  return (
    <Dialog open={searchOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-xl p-0 gap-0 overflow-hidden rounded-2xl glass-card border-border/30">
        <DialogHeader className="sr-only">
          <DialogTitle>بحث</DialogTitle>
          <DialogDescription>بحث في جميع العناصر</DialogDescription>
        </DialogHeader>

        {/* Search input */}
        <div className="flex items-center gap-3 px-5 py-4">
          <Search className="h-5 w-5 text-primary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="بحث في كل شيء..."
            className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground/60"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {groupedResults.length > 0 ? (
            <div className="py-2">
              {groupedResults.map((group, index) => (
                <div key={group.label}>
                  {index > 0 && <Separator className="my-2" />}
                  <ResultGroup
                    groupLabel={group.label}
                    results={group.items}
                    onSelect={handleSelect}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Search className="h-8 w-8 mb-2 opacity-40" />
              <p className="text-sm">
                {query.trim() ? 'لا توجد نتائج' : 'اكتب للبحث...'}
              </p>
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-border/50 text-xs text-muted-foreground">
          <span>⌘K لفتح البحث</span>
          <span>
            <kbd className="bg-muted px-1.5 py-0.5 rounded text-[10px] font-mono">↑↓</kbd>{' '}
            للتنقل{' '}
            <kbd className="bg-muted px-1.5 py-0.5 rounded text-[10px] font-mono">↵</kbd>{' '}
            للاختيار
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
