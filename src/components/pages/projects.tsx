'use client';

import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/app-store';
import type { Project } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  Plus,
  Star,
  Trash2,
  FolderKanban,
  Wrench,
  ExternalLink,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

const statusConfig: Record<
  Project['status'],
  { label: string; color: string; bgColor: string; gradientBg: string }
> = {
  planning: {
    label: 'تخطيط',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/15 border-blue-500/20',
    gradientBg: 'from-blue-500/20 to-blue-500/5',
  },
  'in-progress': {
    label: 'قيد التنفيذ',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/15 border-yellow-500/20',
    gradientBg: 'from-yellow-500/20 to-yellow-500/5',
  },
  completed: {
    label: 'مكتمل',
    color: 'text-green-400',
    bgColor: 'bg-green-500/15 border-green-500/20',
    gradientBg: 'from-green-500/20 to-green-500/5',
  },
  'on-hold': {
    label: 'متوقف',
    color: 'text-red-400',
    bgColor: 'bg-red-500/15 border-red-500/20',
    gradientBg: 'from-red-500/20 to-red-500/5',
  },
};

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return 'الآن';
  if (minutes < 60) return `منذ ${minutes} دقيقة`;
  if (hours < 24) return `منذ ${hours} ساعة`;
  if (days < 7) return `منذ ${days} يوم`;
  if (days < 30) return `منذ ${Math.floor(days / 7)} أسبوع`;
  return `منذ ${Math.floor(days / 30)} شهر`;
}

interface ProjectFormData {
  name: string;
  description: string;
  tools: string;
  status: Project['status'];
  githubUrl: string;
  vercelUrl: string;
}

const initialFormData: ProjectFormData = {
  name: '',
  description: '',
  tools: '',
  status: 'planning',
  githubUrl: '',
  vercelUrl: '',
};

export function ProjectsPage() {
  const { projects, addProject, deleteProject, toggleProjectFavorite, navigateTo } =
    useAppStore();
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState<ProjectFormData>(initialFormData);
  const [activeTab, setActiveTab] = useState('all');

  // Filter projects by status tab
  const filteredProjects = useMemo(() => {
    if (activeTab === 'all') return projects;
    return projects.filter((p) => p.status === activeTab);
  }, [projects, activeTab]);

  // Sort by updated date
  const sortedProjects = useMemo(() => {
    return [...filteredProjects].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [filteredProjects]);

  const handleCreateProject = () => {
    if (!formData.name.trim()) {
      toast.error('يرجى إدخال اسم المشروع');
      return;
    }
    const tools = formData.tools
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    addProject({
      name: formData.name.trim(),
      description: formData.description.trim(),
      tools,
      status: formData.status,
      githubUrl: formData.githubUrl.trim() || undefined,
      vercelUrl: formData.vercelUrl.trim() || undefined,
      isFavorite: false,
    });
    toast.success('تم إنشاء المشروع بنجاح');
    setCreateDialogOpen(false);
    setFormData(initialFormData);
  };

  const handleDeleteProject = (project: Project) => {
    deleteProject(project.id);
    toast.success('تم حذف المشروع');
  };

  const handleToggleFavorite = (project: Project) => {
    toggleProjectFavorite(project.id);
    toast.success(
      project.isFavorite ? 'تم إزالة من المفضلة' : 'تم إضافة إلى المفضلة'
    );
  };

  const handleCardClick = (project: Project) => {
    navigateTo('project-detail', project.id);
  };

  const tabCounts = useMemo(() => {
    return {
      all: projects.length,
      planning: projects.filter((p) => p.status === 'planning').length,
      'in-progress': projects.filter((p) => p.status === 'in-progress').length,
      completed: projects.filter((p) => p.status === 'completed').length,
      'on-hold': projects.filter((p) => p.status === 'on-hold').length,
    };
  }, [projects]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <div className="flex items-center justify-center rounded-xl p-2 bg-primary/10">
              <FolderKanban className="h-5 w-5 text-primary" />
            </div>
            المشاريع
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {projects.length} مشروع
          </p>
        </div>
        <motion.div whileTap={{ scale: 0.97 }}>
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>مشروع جديد</span>
          </Button>
        </motion.div>
      </div>

      {/* Status Filter Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex-wrap">
          <TabsTrigger value="all" className="text-xs transition-all duration-200 hover:scale-105">
            الكل ({tabCounts.all})
          </TabsTrigger>
          <TabsTrigger value="planning" className="text-xs transition-all duration-200 hover:scale-105">
            تخطيط ({tabCounts.planning})
          </TabsTrigger>
          <TabsTrigger value="in-progress" className="text-xs transition-all duration-200 hover:scale-105">
            قيد التنفيذ ({tabCounts['in-progress']})
          </TabsTrigger>
          <TabsTrigger value="completed" className="text-xs transition-all duration-200 hover:scale-105">
            مكتمل ({tabCounts.completed})
          </TabsTrigger>
          <TabsTrigger value="on-hold" className="text-xs transition-all duration-200 hover:scale-105">
            متوقف ({tabCounts['on-hold']})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          {/* Projects Grid */}
          {sortedProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="rounded-2xl bg-muted/30 p-4 mb-4">
                <FolderKanban className="h-10 w-10 text-muted-foreground/40" />
              </div>
              <h3 className="text-lg font-medium mb-1 text-muted-foreground">
                لا توجد مشاريع بعد
              </h3>
              <p className="text-muted-foreground/60 text-sm mt-1">
                أضف أول مشروع لتبدأ
              </p>
              <Button
                onClick={() => setCreateDialogOpen(true)}
                variant="outline"
                className="mt-4"
              >
                <Plus className="h-4 w-4" />
                <span>مشروع جديد</span>
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence mode="popLayout">
                {sortedProjects.map((project, index) => {
                  const status = statusConfig[project.status];
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                    >
                      <div
                        className="glass-card premium-border rounded-xl p-4 cursor-pointer h-full flex flex-col hover-lift"
                        onClick={() => handleCardClick(project)}
                      >
                        {/* Card Header */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-sm truncate flex-1">
                            {project.name}
                          </h3>
                          <div className="flex items-center gap-1 shrink-0">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleFavorite(project);
                              }}
                            >
                              <Star
                                className={`h-4 w-4 ${
                                  project.isFavorite
                                    ? 'fill-yellow-500 text-yellow-500'
                                    : 'text-muted-foreground'
                                }`}
                              />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent
                                onClick={(e) => e.stopPropagation()}
                              >
                                <AlertDialogHeader>
                                  <AlertDialogTitle>
                                    حذف المشروع
                                  </AlertDialogTitle>
                                  <AlertDialogDescription>
                                    هل أنت متأكد من حذف &quot;{project.name}&quot؛؟ لا
                                    يمكن التراجع عن هذا الإجراء.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>إلغاء</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleDeleteProject(project)}
                                    className="bg-destructive text-white hover:bg-destructive/90"
                                  >
                                    حذف
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <Badge
                          variant="outline"
                          className={`mb-2 text-xs bg-gradient-to-r ${status.gradientBg} ${status.color} ${status.bgColor}`}
                        >
                          {status.label}
                        </Badge>

                        {/* Description */}
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-1">
                          {project.description || 'لا يوجد وصف...'}
                        </p>

                        {/* Tools */}
                        {project.tools.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-3">
                            {project.tools.slice(0, 4).map((tool) => (
                              <span key={tool} className="tag-badge">
                                <Wrench className="h-2.5 w-2.5" />
                                {tool}
                              </span>
                            ))}
                            {project.tools.length > 4 && (
                              <span className="tag-badge">
                                +{project.tools.length - 4}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Links */}
                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <Badge
                              variant="outline"
                              className="text-xs gap-1"
                            >
                              <ExternalLink className="h-3 w-3" />
                              GitHub
                            </Badge>
                          )}
                          {project.vercelUrl && (
                            <Badge
                              variant="outline"
                              className="text-xs gap-1"
                            >
                              <ExternalLink className="h-3 w-3" />
                              Vercel
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground flex items-center gap-1 mr-auto">
                            <Clock className="h-3 w-3" />
                            {timeAgo(project.updatedAt)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Create Project Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>مشروع جديد</DialogTitle>
            <DialogDescription>
              أضف مشروع جديد إلى مجموعتك
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto">
            <div className="space-y-2">
              <Label htmlFor="project-name">اسم المشروع *</Label>
              <Input
                id="project-name"
                placeholder="اسم المشروع"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-desc">الوصف</Label>
              <Textarea
                id="project-desc"
                placeholder="وصف المشروع..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-tools">
                الأدوات المستخدمة (مفصولة بفواصل)
              </Label>
              <Input
                id="project-tools"
                placeholder="مثال: React, Next.js, Prisma"
                value={formData.tools}
                onChange={(e) =>
                  setFormData({ ...formData, tools: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>الحالة</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Project['status']) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planning">تخطيط</SelectItem>
                  <SelectItem value="in-progress">قيد التنفيذ</SelectItem>
                  <SelectItem value="completed">مكتمل</SelectItem>
                  <SelectItem value="on-hold">متوقف</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-github">رابط GitHub (اختياري)</Label>
              <Input
                id="project-github"
                placeholder="https://github.com/..."
                value={formData.githubUrl}
                onChange={(e) =>
                  setFormData({ ...formData, githubUrl: e.target.value })
                }
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-vercel">
                رابط Vercel (اختياري)
              </Label>
              <Input
                id="project-vercel"
                placeholder="https://your-app.vercel.app"
                value={formData.vercelUrl}
                onChange={(e) =>
                  setFormData({ ...formData, vercelUrl: e.target.value })
                }
                dir="ltr"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCreateDialogOpen(false)}
            >
              إلغاء
            </Button>
            <Button onClick={handleCreateProject}>إنشاء</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
