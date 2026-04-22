'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Wrench,
  FileText,
  MessageSquare,
  FolderKanban,
  Bookmark,
  Star,
  Sparkles,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/app-store';
import type { PageView } from '@/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface NavItem {
  id: PageView;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'tools', label: 'الأدوات', icon: Wrench },
  { id: 'notes', label: 'الملاحظات', icon: FileText },
  { id: 'prompts', label: 'المطالبات', icon: MessageSquare },
  { id: 'projects', label: 'المشاريع', icon: FolderKanban },
  { id: 'resources', label: 'المصادر', icon: Bookmark },
  { id: 'favorites', label: 'المفضلات', icon: Star },
];

function SidebarContent({
  collapsed,
  onItemClick,
}: {
  collapsed: boolean;
  onItemClick?: () => void;
}) {
  const { currentPage, setCurrentPage } = useAppStore();

  return (
    <div className="flex flex-col h-full">
      {/* Branding */}
      <div
        className={cn(
          'flex items-center h-14 px-4 shrink-0 border-b border-border/50',
          collapsed ? 'justify-center' : 'gap-2'
        )}
      >
        <Sparkles className="h-5 w-5 text-primary shrink-0" />
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="text-base font-bold whitespace-nowrap overflow-hidden"
            >
              Vibe Vault
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-3">
        <nav className="flex flex-col gap-1 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            const button = (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  onItemClick?.();
                }}
                className={cn(
                  'w-full flex items-center rounded-lg text-sm font-medium transition-all duration-200',
                  collapsed
                    ? 'justify-center h-10 w-10 mx-auto'
                    : 'gap-3 px-3 py-2',
                  isActive
                    ? 'sidebar-active bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                )}
              >
                <Icon className={cn('shrink-0', collapsed ? 'h-5 w-5' : 'h-4 w-4')} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );

            if (collapsed) {
              return (
                <Tooltip key={item.id} delayDuration={0}>
                  <TooltipTrigger asChild>{button}</TooltipTrigger>
                  <TooltipContent side="left" sideOffset={8}>
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return button;
          })}
        </nav>
      </ScrollArea>

      {/* Collapse toggle - desktop only */}
      <div className="hidden md:block border-t border-border/50 p-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => useAppStore.getState().toggleSidebar()}
          className={cn(
            'w-full flex items-center text-muted-foreground hover:text-foreground',
            collapsed ? 'justify-center h-9' : 'gap-2'
          )}
        >
          {collapsed ? (
            <PanelRightOpen className="h-4 w-4" />
          ) : (
            <>
              <PanelRightClose className="h-4 w-4" />
              <span className="text-xs">طي القائمة</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

export function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useAppStore();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [sidebarOpen, setSidebarOpen]);

  // Handle Cmd+B on mobile to toggle sheet
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key === 'b' &&
        window.innerWidth < 768
      ) {
        e.preventDefault();
        setSidebarOpen(!sidebarOpen);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen, setSidebarOpen]);

  const closeMobileSheet = useCallback(() => {
    setSidebarOpen(false);
  }, [setSidebarOpen]);

  // Mobile sidebar (Sheet drawer)
  if (isMobile) {
    return (
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent
          side="right"
          className="w-72 p-0 bg-sidebar border-sidebar-border"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>القائمة الجانبية</SheetTitle>
          </SheetHeader>
          <SidebarContent collapsed={false} onItemClick={closeMobileSheet} />
        </SheetContent>
      </Sheet>
    );
  }

  // Desktop sidebar
  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 240 : 64 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="hidden md:flex flex-col h-full border-l border-border/50 glass shrink-0 overflow-hidden"
    >
      <SidebarContent collapsed={!sidebarOpen} />
    </motion.aside>
  );
}
