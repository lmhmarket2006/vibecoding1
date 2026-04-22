import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Tool, Note, Prompt, Project, CodeSnippet, ProjectFile, Tip, PageView } from '@/types';
import { seedData } from '@/lib/seed-data';

interface AppState {
  // Navigation
  currentPage: PageView;
  selectedItemId: string | null;
  setCurrentPage: (page: PageView) => void;
  navigateTo: (page: PageView, id?: string) => void;

  // Search
  searchQuery: string;
  searchOpen: boolean;
  setSearchQuery: (query: string) => void;
  setSearchOpen: (open: boolean) => void;

  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Tools
  tools: Tool[];
  addTool: (tool: Omit<Tool, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTool: (id: string, tool: Partial<Tool>) => void;
  deleteTool: (id: string) => void;
  toggleToolFavorite: (id: string) => void;

  // Notes
  notes: Note[];
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  toggleNoteFavorite: (id: string) => void;

  // Prompts
  prompts: Prompt[];
  addPrompt: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updatePrompt: (id: string, prompt: Partial<Prompt>) => void;
  deletePrompt: (id: string) => void;
  togglePromptFavorite: (id: string) => void;

  // Projects
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  toggleProjectFavorite: (id: string) => void;

  // Code Snippets
  codes: CodeSnippet[];
  addCode: (code: Omit<CodeSnippet, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCode: (id: string, code: Partial<CodeSnippet>) => void;
  deleteCode: (id: string) => void;
  toggleCodeFavorite: (id: string) => void;

  // Project Files
  files: ProjectFile[];
  addFile: (file: Omit<ProjectFile, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateFile: (id: string, file: Partial<ProjectFile>) => void;
  deleteFile: (id: string) => void;
  toggleFileFavorite: (id: string) => void;

  // Tips
  tips: Tip[];
  addTip: (tip: Omit<Tip, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTip: (id: string, tip: Partial<Tip>) => void;
  deleteTip: (id: string) => void;
  toggleTipFavorite: (id: string) => void;

  // Seeded flag
  _seeded: boolean;

  // Data management
  exportData: () => string;
  importData: (jsonString: string) => boolean;
  clearAllData: () => void;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

function now(): string {
  return new Date().toISOString();
}

function applySeed(state: { tools: Tool[]; notes: Note[]; prompts: Prompt[]; projects: Project[]; codes: CodeSnippet[]; files: ProjectFile[]; tips: Tip[] }) {
  if (state.tools.length > 0 || state.notes.length > 0 || state.prompts.length > 0) return;
  const seed = seedData();
  state.tools = seed.tools;
  state.notes = seed.notes;
  state.prompts = seed.prompts;
  state.projects = seed.projects;
  state.codes = seed.codes;
  state.tips = seed.tips;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Navigation
      currentPage: 'dashboard' as PageView,
      selectedItemId: null,
      setCurrentPage: (page) => set({ currentPage: page, selectedItemId: null }),
      navigateTo: (page, id) => set({ currentPage: page, selectedItemId: id || null }),

      // Search
      searchQuery: '',
      searchOpen: false,
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSearchOpen: (open) => set({ searchOpen: open }),

      // Sidebar
      sidebarOpen: true,
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      // Tools
      tools: [],
      addTool: (tool) =>
        set((s) => ({
          tools: [...s.tools, { ...tool, id: generateId(), createdAt: now(), updatedAt: now() }],
        })),
      updateTool: (id, updates) =>
        set((s) => ({ tools: s.tools.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: now() } : t)) })),
      deleteTool: (id) => set((s) => ({ tools: s.tools.filter((t) => t.id !== id) })),
      toggleToolFavorite: (id) =>
        set((s) => ({ tools: s.tools.map((t) => (t.id === id ? { ...t, isFavorite: !t.isFavorite, updatedAt: now() } : t)) })),

      // Notes
      notes: [],
      addNote: (note) =>
        set((s) => ({ notes: [...s.notes, { ...note, id: generateId(), createdAt: now(), updatedAt: now() }] })),
      updateNote: (id, updates) =>
        set((s) => ({ notes: s.notes.map((n) => (n.id === id ? { ...n, ...updates, updatedAt: now() } : n)) })),
      deleteNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
      toggleNoteFavorite: (id) =>
        set((s) => ({ notes: s.notes.map((n) => (n.id === id ? { ...n, isFavorite: !n.isFavorite, updatedAt: now() } : n)) })),

      // Prompts
      prompts: [],
      addPrompt: (prompt) =>
        set((s) => ({ prompts: [...s.prompts, { ...prompt, id: generateId(), createdAt: now(), updatedAt: now() }] })),
      updatePrompt: (id, updates) =>
        set((s) => ({ prompts: s.prompts.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: now() } : p)) })),
      deletePrompt: (id) => set((s) => ({ prompts: s.prompts.filter((p) => p.id !== id) })),
      togglePromptFavorite: (id) =>
        set((s) => ({ prompts: s.prompts.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite, updatedAt: now() } : p)) })),

      // Projects
      projects: [],
      addProject: (project) =>
        set((s) => ({ projects: [...s.projects, { ...project, id: generateId(), createdAt: now(), updatedAt: now() }] })),
      updateProject: (id, updates) =>
        set((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: now() } : p)) })),
      deleteProject: (id) => set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),
      toggleProjectFavorite: (id) =>
        set((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite, updatedAt: now() } : p)) })),

      // Code Snippets
      codes: [],
      addCode: (code) =>
        set((s) => ({ codes: [...s.codes, { ...code, id: generateId(), createdAt: now(), updatedAt: now() }] })),
      updateCode: (id, updates) =>
        set((s) => ({ codes: s.codes.map((c) => (c.id === id ? { ...c, ...updates, updatedAt: now() } : c)) })),
      deleteCode: (id) => set((s) => ({ codes: s.codes.filter((c) => c.id !== id) })),
      toggleCodeFavorite: (id) =>
        set((s) => ({ codes: s.codes.map((c) => (c.id === id ? { ...c, isFavorite: !c.isFavorite, updatedAt: now() } : c)) })),

      // Project Files
      files: [],
      addFile: (file) =>
        set((s) => ({ files: [...s.files, { ...file, id: generateId(), createdAt: now(), updatedAt: now() }] })),
      updateFile: (id, updates) =>
        set((s) => ({ files: s.files.map((f) => (f.id === id ? { ...f, ...updates, updatedAt: now() } : f)) })),
      deleteFile: (id) => set((s) => ({ files: s.files.filter((f) => f.id !== id) })),
      toggleFileFavorite: (id) =>
        set((s) => ({ files: s.files.map((f) => (f.id === id ? { ...f, isFavorite: !f.isFavorite, updatedAt: now() } : f)) })),

      // Tips
      tips: [],
      addTip: (tip) =>
        set((s) => ({ tips: [...s.tips, { ...tip, id: generateId(), createdAt: now(), updatedAt: now() }] })),
      updateTip: (id, updates) =>
        set((s) => ({ tips: s.tips.map((t) => (t.id === id ? { ...t, ...updates, updatedAt: now() } : t)) })),
      deleteTip: (id) => set((s) => ({ tips: s.tips.filter((t) => t.id !== id) })),
      toggleTipFavorite: (id) =>
        set((s) => ({ tips: s.tips.map((t) => (t.id === id ? { ...t, isFavorite: !t.isFavorite, updatedAt: now() } : t)) })),

      // Seeded
      _seeded: false,

      // Data management
      exportData: () => {
        const state = get();
        const data = {
          version: 2,
          exportedAt: now(),
          tools: state.tools,
          notes: state.notes,
          prompts: state.prompts,
          projects: state.projects,
          codes: state.codes,
          files: state.files.map((f) => ({ ...f, dataUrl: f.dataUrl })),
          tips: state.tips,
        };
        return JSON.stringify(data, null, 2);
      },
      importData: (jsonString: string) => {
        try {
          const data = JSON.parse(jsonString);
          if (!data.version || !data.tools || !data.notes || !data.prompts || !data.projects) return false;
          set({
            tools: data.tools || [],
            notes: data.notes || [],
            prompts: data.prompts || [],
            projects: data.projects || [],
            codes: data.codes || [],
            files: data.files || [],
            tips: data.tips || [],
          });
          return true;
        } catch {
          return false;
        }
      },
      clearAllData: () => {
        set({ tools: [], notes: [], prompts: [], projects: [], codes: [], files: [], tips: [] });
      },
    }),
    {
      name: 'dom-dom-storage',
      partialize: (state) => ({
        tools: state.tools,
        notes: state.notes,
        prompts: state.prompts,
        projects: state.projects,
        codes: state.codes,
        files: state.files,
        tips: state.tips,
        _seeded: state._seeded,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && !state._seeded) {
          applySeed(state);
          state._seeded = true;
        }
      },
    }
  )
);
