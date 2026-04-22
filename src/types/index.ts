export interface Tool {
  id: string;
  name: string;
  url: string;
  category: string;
  description: string;
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  category: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Prompt {
  id: string;
  title: string;
  category: string;
  content: string;
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tools: string[];
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold';
  githubUrl?: string;
  vercelUrl?: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  code: string;
  description: string;
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  type: string;
  size: number;
  dataUrl: string;
  projectId?: string;
  description: string;
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Tip {
  id: string;
  title: string;
  content: string;
  category: string;
  icon: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FavoriteItem {
  id: string;
  type: 'tool' | 'note' | 'prompt' | 'project' | 'code' | 'file' | 'tip';
  title: string;
  description: string;
  tags: string[];
  createdAt: string;
}

export type PageView =
  | 'dashboard'
  | 'tools'
  | 'notes'
  | 'prompts'
  | 'projects'
  | 'codes'
  | 'files'
  | 'resources'
  | 'tips'
  | 'favorites'
  | 'tool-detail'
  | 'note-detail'
  | 'prompt-detail'
  | 'project-detail'
  | 'code-detail'
  | 'tip-detail';

export interface AppData {
  tools: Tool[];
  notes: Note[];
  prompts: Prompt[];
  projects: Project[];
  codes: CodeSnippet[];
  files: ProjectFile[];
  tips: Tip[];
}
