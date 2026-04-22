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

export interface FavoriteItem {
  id: string;
  type: 'tool' | 'note' | 'prompt' | 'project';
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
  | 'resources'
  | 'favorites'
  | 'tool-detail'
  | 'note-detail'
  | 'prompt-detail'
  | 'project-detail';

export interface AppData {
  tools: Tool[];
  notes: Note[];
  prompts: Prompt[];
  projects: Project[];
}
