'use client';

import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/app-store';
import type { Project } from '@/types';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  ArrowRight,
  Star,
  Trash2,
  Pencil,
  Wrench,
  ExternalLink,
  Clock,
  Calendar,
  Github,
  Globe,
  FolderKanban,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const statusConfig: Record<
  Project['status'],
  { label: string; color: string; bgColor: string; gradientBg: string; progress: number }
> = {
  planning: {
    label: 'تخطيط',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/15 border-blue-500/20',
    gradientBg: 'from-blue-500/20 to-blue-600/5',
    progress: 10,
  },
  'in-progress': {
    label: 'قيد التنفيذ',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/15 border-amber-500/20',
    gradientBg: 'from-amber-500/20 to-orange-500/5',
    progress: 50,
  },
  completed: {
    label: 'مكتمل',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/15 border-emerald-500/20',
    gradientBg: 'from-emerald-500/20 to-green-500/5',
    progress: 100,
  },
  'on-hold': {
    label: 'متوقف',
    color: 'text-red-400',
    bgColor: 'bg-red-500/15 border-red-500/20',
    gradientBg: 'from-red-500/20 to-red-600/5',
    progress: 25,
  },
};

function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateStr));
}

interface ProjectFormData {
  name: string;
  description: string;
  tools: string;
  status: Project['status'];
  githubUrl: string;
  vercelUrl: string;
}

export function ProjectDetailPage() {
  const {
    selectedItemId,
    projects,
    navigateTo,
    updateProject,
    deleteProject,
    toggleProjectFavorite,
  } = useAppStore();

  const project = projects.find((p) => p.id === selectedItemId);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [formData, setFormData] = useState<ProjectFormData>({
    name: '',
    description: '',
    tools: '',
    status: 'planning',
    githubUrl: '',
    vercelUrl: '',
  });

  const status = project ? statusConfig[project.status] : null;

  const handleDelete = () => {
    if (!project) return;
    deleteProject(project.id);
    toast.success('تم حذف المشروع');
    navigateTo('projects');
  };

  const handleToggleFavorite = () => {
    if (!project) return;
    toggleProjectFavorite(project.id);
  };

  const handleOpenEdit = () => {
    if (!project) return;
    setFormData({
      name: project.name,
      description: project.description,
      tools: project.tools.join(', '),
      status: project.status,
      githubUrl: project.githubUrl || '',
      vercelUrl: project.vercelUrl || '',
    });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!project) return;
    if (!formData.name.trim()) {
      toast.error('يرجى إدخال اسم المشروع');
      return;
    }
    const tools = formData.tools
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    updateProject(project.id, {
      name: formData.name.trim(),
      description: formData.description.trim(),
      tools,
      status: formData.status,
      githubUrl: formData.githubUrl.trim() || undefined,
      vercelUrl: formData.vercelUrl.trim() || undefined,
    });
    toast.success('تم تحديث المشروع');
    setEditDialogOpen(false);
  };

  const handleStatusChange = (newStatus: Project['status']) => {
    if (!project) return;
    updateProject(project.id, { status: newStatus });
    toast.success('تم تغيير حالة المشروع');
  };

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-center rounded-xl p-3 bg-muted/50 mb-4">
            <FolderKanban className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <p className="text-muted-foreground">لم يتم العثور على المشروع</p>
          <Button
            variant="outline"
            className="mt-4 gap-2 hover-lift"
            onClick={() => navigateTo('projects')}
          >
            <ArrowRight className="h-4 w-4" />
            العودة للمشاريع
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      {/* Back Button */}
      <motion.div whileTap={{ scale: 0.97 }}>
        <Button
          variant="ghost"
          className="gap-2 text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => navigateTo('projects')}
        >
          <ArrowRight className="h-4 w-4" />
          <span className="text-sm">العودة للمشاريع</span>
        </Button>
      </motion.div>

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.3 }}
        className="flex items-center gap-3 mb-2"
      >
        <div className="flex items-center justify-center rounded-xl p-2.5 bg-primary/10">
          <FolderKanban className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">{project.name}</h1>
          <p className="text-sm text-muted-foreground">{status?.label}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <motion.div whileTap={{ scale: 0.85 }}>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={handleToggleFavorite}
            >
              <Star
                className={`h-4.5 w-4.5 transition-colors ${
                  project.isFavorite
                    ? 'fill-yellow-500 text-yellow-500'
                    : 'text-muted-foreground'
                }`}
              />
            </Button>
          </motion.div>
          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground transition-colors"
              onClick={handleOpenEdit}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </motion.div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <motion.div whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </motion.div>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>حذف المشروع</AlertDialogTitle>
                <AlertDialogDescription>
                  هل أنت متأكد من حذف &quot;{project.name}&quot؛؟ لا يمكن التراجع عن هذا
                  الإجراء.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>إلغاء</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive text-white hover:bg-destructive/90"
                >
                  حذف
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </motion.div>

      {/* Status & Progress */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="glass-card premium-border rounded-xl p-5 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-semibold text-muted-foreground">الحالة</h3>
            <Badge
              variant="outline"
              className={`text-xs ${status?.color} ${status?.bgColor} border`}
            >
              {status?.label}
            </Badge>
          </div>
          <Select
            value={project.status}
            onValueChange={(value: Project['status']) =>
              handleStatusChange(value)
            }
          >
            <SelectTrigger className="w-36 h-8 text-xs">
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
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>التقدم</span>
            <span className="font-medium">{status?.progress}%</span>
          </div>
          <div className="relative h-2 rounded-full bg-muted/50 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${status?.progress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
              className={`absolute inset-y-0 right-0 rounded-full bg-gradient-to-l ${status?.gradientBg}`}
              style={{
                background: project.status === 'planning'
                  ? 'linear-gradient(to left, #3b82f6, #6366f1)'
                  : project.status === 'in-progress'
                    ? 'linear-gradient(to left, #f59e0b, #f97316)'
                    : project.status === 'completed'
                      ? 'linear-gradient(to left, #10b981, #22c55e)'
                      : 'linear-gradient(to left, #ef4444, #dc2626)',
              }}
            />
          </div>
        </div>
      </motion.div>

      {/* Description */}
      {project.description && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.3 }}
          className="glass-card premium-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">الوصف</h3>
          <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
            {project.description}
          </p>
        </motion.div>
      )}

      {/* Tools Used */}
      {project.tools.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="glass-card premium-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
            <Wrench className="h-4 w-4" />
            الأدوات المستخدمة
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="tag-badge hover:bg-primary/10 transition-colors cursor-default gap-1"
              >
                <Wrench className="h-2.5 w-2.5" />
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Links */}
      {(project.githubUrl || project.vercelUrl) && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="glass-card premium-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">الروابط</h3>
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card hover-lift text-sm cursor-pointer"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </motion.a>
            )}
            {project.vercelUrl && (
              <motion.a
                href={project.vercelUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card hover-lift text-sm cursor-pointer"
              >
                <Globe className="h-4 w-4" />
                <span>Vercel</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </motion.a>
            )}
          </div>
        </motion.div>
      )}

      {/* Timestamps */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.3 }}
        className="glass-card premium-border rounded-xl p-5"
      >
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">المعلومات</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground/70">
            <div className="flex items-center justify-center rounded-lg p-2 bg-muted/50">
              <Calendar className="h-4 w-4 shrink-0" />
            </div>
            <div>
              <span className="block text-xs text-muted-foreground/50 mb-0.5">تاريخ الإنشاء</span>
              <span className="text-foreground/90 text-sm">
                {formatDate(project.createdAt)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground/70">
            <div className="flex items-center justify-center rounded-lg p-2 bg-muted/50">
              <Clock className="h-4 w-4 shrink-0" />
            </div>
            <div>
              <span className="block text-xs text-muted-foreground/50 mb-0.5">آخر تحديث</span>
              <span className="text-foreground/90 text-sm">
                {formatDate(project.updatedAt)}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edit Project Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>تعديل المشروع</DialogTitle>
            <DialogDescription>
              قم بتحديث معلومات المشروع
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto">
            <div className="space-y-2">
              <Label htmlFor="edit-name">اسم المشروع *</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-desc">الوصف</Label>
              <Textarea
                id="edit-desc"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tools">
                الأدوات المستخدمة (مفصولة بفواصل)
              </Label>
              <Input
                id="edit-tools"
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
              <Label htmlFor="edit-github">رابط GitHub</Label>
              <Input
                id="edit-github"
                placeholder="https://github.com/..."
                value={formData.githubUrl}
                onChange={(e) =>
                  setFormData({ ...formData, githubUrl: e.target.value })
                }
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-vercel">رابط Vercel</Label>
              <Input
                id="edit-vercel"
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
              onClick={() => setEditDialogOpen(false)}
            >
              إلغاء
            </Button>
            <Button onClick={handleSaveEdit}>حفظ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
