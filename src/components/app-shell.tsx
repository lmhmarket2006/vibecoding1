'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useAppStore } from '@/store/app-store';
import { Sidebar } from '@/components/sidebar';
import { SearchDialog } from '@/components/search-dialog';
import { DashboardPage } from '@/components/pages/dashboard';
import { ToolsPage } from '@/components/pages/tools';
import { NotesPage } from '@/components/pages/notes';
import { PromptsPage } from '@/components/pages/prompts';
import { ProjectsPage } from '@/components/pages/projects';
import { ResourcesPage } from '@/components/pages/resources';
import { FavoritesPage } from '@/components/pages/favorites';
import { ToolDetailPage } from '@/components/pages/tool-detail';
import { NoteDetailPage } from '@/components/pages/note-detail';
import { PromptDetailPage } from '@/components/pages/prompt-detail';
import { ProjectDetailPage } from '@/components/pages/project-detail';
import { CodesPage } from '@/components/pages/codes';
import { FilesPage } from '@/components/pages/files';
import { TipsPage } from '@/components/pages/tips';
import { CodeDetailPage } from '@/components/pages/code-detail';
import { TipDetailPage } from '@/components/pages/tip-detail';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Sun, Moon, Menu, Search, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const emptySubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function AppShell() {
  const { currentPage, sidebarOpen, setSidebarOpen, searchOpen, setSearchOpen } = useAppStore();
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault();
        setSidebarOpen(!sidebarOpen);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, sidebarOpen, setSearchOpen, setSidebarOpen]);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'tools':
        return <ToolsPage />;
      case 'notes':
        return <NotesPage />;
      case 'prompts':
        return <PromptsPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'resources':
        return <ResourcesPage />;
      case 'favorites':
        return <FavoritesPage />;
      case 'tool-detail':
        return <ToolDetailPage />;
      case 'note-detail':
        return <NoteDetailPage />;
      case 'prompt-detail':
        return <PromptDetailPage />;
      case 'project-detail':
        return <ProjectDetailPage />;
      case 'codes':
        return <CodesPage />;
      case 'files':
        return <FilesPage />;
      case 'tips':
        return <TipsPage />;
      case 'code-detail':
        return <CodeDetailPage />;
      case 'tip-detail':
        return <TipDetailPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex h-screen overflow-hidden main-content-layer">
        {/* Sidebar */}
        <Sidebar />

        {/* Mobile overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Main content area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Top bar */}
          <header className="h-14 glass flex items-center justify-between px-4 md:px-6 shrink-0 z-30 relative">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <Menu className="h-5 w-5" />
              </Button>

              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h1 className="text-lg font-semibold hidden sm:block">Dom Dom</h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Search button */}
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:flex items-center gap-2 text-muted-foreground h-9 px-4 w-72 justify-start glass hover:bg-accent/30 transition-all duration-300"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="h-3.5 w-3.5" />
                <span className="text-xs">بحث سريع...</span>
                <kbd className="mr-auto bg-muted px-1.5 py-0.5 rounded text-[10px] font-mono">
                  ⌘K
                </kbd>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="sm:hidden"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="h-4 w-4" />
              </Button>

              {/* Theme toggle */}
              {mounted && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <motion.div whileTap={{ rotate: 180 }} transition={{ duration: 0.3 }}>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                      >
                        {theme === 'dark' ? (
                          <Sun className="h-4 w-4" />
                        ) : (
                          <Moon className="h-4 w-4" />
                        )}
                      </Button>
                    </motion.div>
                  </TooltipTrigger>
                  <TooltipContent>
                    {theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
                  </TooltipContent>
                </Tooltip>
              )}
            </div>
          </header>

          {/* Page content */}
          <div className="flex-1 overflow-auto p-4 md:p-6 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 12, scale: 0.995 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.995 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="page-transition h-full"
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Search dialog */}
        <SearchDialog />
      </div>
    </TooltipProvider>
  );
}
