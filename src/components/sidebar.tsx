'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Wrench, FileText, MessageSquare, FolderKanban,
  Code2, FolderOpen, Bookmark, Lightbulb, Star, Sparkles,
  PanelRightClose, PanelRightOpen, Download, Upload, Trash2,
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { toast } from 'sonner';

interface NavItem {
  id: PageView;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'tools', label: 'الأدوات', icon: Wrench },
  { id: 'codes', label: 'اكوادي', icon: Code2 },
  { id: 'notes', label: 'الملاحظات', icon: FileText },
  { id: 'prompts', label: 'المطالبات', icon: MessageSquare },
  { id: 'projects', label: 'المشاريع', icon: FolderKanban },
  { id: 'files', label: 'الملفات', icon: FolderOpen },
  { id: 'tips', label: 'النصائح', icon: Lightbulb },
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
          'flex items-center h-14 px-4 shrink-0 relative',
          collapsed ? 'justify-center' : 'gap-2.5'
        )}
      >
        <motion.div whileHover={{ rotate: 15 }} transition={{ duration: 0.3 }}>
          <Sparkles className="h-5 w-5 text-primary shrink-0" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="text-base font-bold whitespace-nowrap overflow-hidden"
            >
              Dom Dom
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
                  'w-full flex items-center rounded-lg text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]',
                  collapsed
                    ? 'justify-center h-10 w-10 mx-auto'
                    : 'gap-3 px-3 py-2',
                  isActive
                    ? 'sidebar-active bg-accent text-accent-foreground shadow-sm'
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

      {/* Data management + Collapse toggle - desktop only */}
      <div className="border-t border-border/50 p-2 flex flex-col gap-1">
        <DataButtons collapsed={collapsed} />
        <Separator className="my-1" />
        <div className="hidden md:block">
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
    </div>
  );
}

function DataButtons({ collapsed }: { collapsed: boolean }) {
  const { exportData, importData, clearAllData, tools, notes, prompts, projects, codes, files, tips } = useAppStore();
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [showMergeDialog, setShowMergeDialog] = useState(false);
  const [pendingImportData, setPendingImportData] = useState<string | null>(null);
  const totalItems = tools.length + notes.length + prompts.length + projects.length + codes.length + files.length + tips.length;

  const handleExport = () => {
    const json = exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const date = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `dom-dom-backup-${date}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('تم تصدير البيانات بنجاح');
  };

  const handleImportClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const text = await file.text();
      try {
        const parsed = JSON.parse(text);
        if (!parsed.version || parsed.version < 1) {
          toast.error('ملف غير صالح - إصدار غير مدعوم');
          return;
        }
        setPendingImportData(text);
        setShowMergeDialog(true);
      } catch {
        toast.error('ملف غير صالح - تأكد من اختيار ملف JSON صحيح');
      }
    };
    input.click();
  };

  const confirmImport = (merge: boolean) => {
    if (!pendingImportData) return;
    if (merge) {
      try {
        const data = JSON.parse(pendingImportData);
        const state = useAppStore.getState();
        const merged = {
          tools: [...state.tools, ...(data.tools || [])],
          notes: [...state.notes, ...(data.notes || [])],
          prompts: [...state.prompts, ...(data.prompts || [])],
          projects: [...state.projects, ...(data.projects || [])],
          codes: [...state.codes, ...(data.codes || [])],
          files: [...(state.files || []), ...(data.files || [])],
          tips: [...state.tips, ...(data.tips || [])],
        };
        const mergedJson = JSON.stringify({ ...data, ...merged });
        const success = state.importData(mergedJson);
        if (success) {
          toast.success(`تم دمج البيانات بنجاح (${(data.tools || []).length + (data.notes || []).length + (data.prompts || []).length + (data.projects || []).length + (data.codes || []).length + (data.files || []).length + (data.tips || []).length} عنصر)`);
        }
      } catch {
        toast.error('حدث خطأ أثناء دمج البيانات');
      }
    } else {
      const success = importData(pendingImportData);
      if (success) {
        toast.success('تم استيراد البيانات بنجاح');
      } else {
        toast.error('فشل استيراد البيانات - تحقق من الملف');
      }
    }
    setShowMergeDialog(false);
    setPendingImportData(null);
  };

  const confirmClear = () => {
    clearAllData();
    setShowClearDialog(false);
    toast.success('تم حذف جميع البيانات');
  };

  const btnClass = cn(
    'w-full flex items-center text-muted-foreground hover:text-foreground',
    collapsed ? 'justify-center h-9' : 'gap-2'
  );

  if (collapsed) {
    return (
      <>
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="sm" className={btnClass} onClick={handleExport}>
              <Download className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left" sideOffset={8}>تصدير البيانات</TooltipContent>
        </Tooltip>
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="sm" className={btnClass} onClick={handleImportClick}>
              <Upload className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="left" sideOffset={8}>استيراد البيانات</TooltipContent>
        </Tooltip>
        {totalItems > 0 && (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm" className={cn(btnClass, 'text-destructive hover:text-destructive')} onClick={() => setShowClearDialog(true)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left" sideOffset={8}>حذف جميع البيانات</TooltipContent>
          </Tooltip>
        )}

        {/* Clear confirmation dialog */}
        <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>حذف جميع البيانات</AlertDialogTitle>
              <AlertDialogDescription>
                هل أنت متأكد من حذف جميع البيانات؟ سيتم حذف جميع الأدوات والملاحظات والمطالبات والمشاريع بشكل نهائي ولا يمكن التراجع.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>إلغاء</AlertDialogCancel>
              <AlertDialogAction onClick={confirmClear} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                حذف الكل
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Merge dialog */}
        <AlertDialog open={showMergeDialog} onOpenChange={setShowMergeDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>استيراد البيانات</AlertDialogTitle>
              <AlertDialogDescription>
                هل تريد دمج البيانات المستوردة مع البيانات الحالية، أم استبدالها بالكامل؟
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-col gap-2 sm:flex-row">
              <AlertDialogCancel>إلغاء</AlertDialogCancel>
              <AlertDialogAction onClick={() => confirmImport(true)}>
                دمج البيانات
              </AlertDialogAction>
              <AlertDialogAction onClick={() => confirmImport(false)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                استبدال بالكامل
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    );
  }

  return (
    <>
      <Button variant="ghost" size="sm" className={btnClass} onClick={handleExport}>
        <Download className="h-4 w-4" />
        <span className="text-xs">تصدير البيانات</span>
      </Button>
      <Button variant="ghost" size="sm" className={btnClass} onClick={handleImportClick}>
        <Upload className="h-4 w-4" />
        <span className="text-xs">استيراد البيانات</span>
      </Button>
      {totalItems > 0 && (
        <Button variant="ghost" size="sm" className={cn(btnClass, 'text-destructive hover:text-destructive')} onClick={() => setShowClearDialog(true)}>
          <Trash2 className="h-4 w-4" />
          <span className="text-xs">حذف الكل</span>
        </Button>
      )}

      {/* Clear confirmation dialog */}
      <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>حذف جميع البيانات</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف جميع البيانات؟ سيتم حذف جميع الأدوات والملاحظات والمطالبات والمشاريع بشكل نهائي ولا يمكن التراجع.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={confirmClear} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              حذف الكل
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Merge dialog */}
      <AlertDialog open={showMergeDialog} onOpenChange={setShowMergeDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>استيراد البيانات</AlertDialogTitle>
            <AlertDialogDescription>
              هل تريد دمج البيانات المستوردة مع البيانات الحالية، أم استبدالها بالكامل؟
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col gap-2 sm:flex-row">
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction onClick={() => confirmImport(true)}>
              دمج البيانات
            </AlertDialogAction>
            <AlertDialogAction onClick={() => confirmImport(false)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              استبدال بالكامل
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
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
      className="hidden md:flex flex-col h-full shrink-0 overflow-hidden relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 left-0 w-px bg-border/30 pointer-events-none" />
      <SidebarContent collapsed={!sidebarOpen} />
    </motion.aside>
  );
}
