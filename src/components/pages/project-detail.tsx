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
  { label: string; color: string; bgColor: string; progress: number }
> = {
  planning: {
    label: 'تخطيط',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/15 border-blue-500/20',
    progress: 10,
  },
  'in-progress': {
    label: 'قيد التنفيذ',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/15 border-yellow-500/20',
    progress: 50,
  },
  completed: {
    label: 'مكتمل',
    color: 'text-green-400',
    bgColor: 'bg-green-500/15 border-green-500/20',
    progress: 100,
  },
  'on-hold': {
    label: 'متوقف',
    color: 'text-red-400',
    bgColor: 'bg-red-500/15 border-red-500/20',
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-muted-foreground">لم يتم العثور على المشروع</p>
          <Button
            variant="outline"
            className="mt-4"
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
      className="space-y-6 max-w-3xl mx-auto"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={() => navigateTo('projects')}
          >
            <ArrowRight className="h-4 w-4" />
          </Button>
          <div className="glass-card rounded-full p-2 shrink-0">
            <FolderKanban className="h-5 w-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-bold truncate">{project.name}</h1>
            <p className="text-xs text-muted-foreground">
              {status?.label}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleToggleFavorite}
          >
            <Star
              className={`h-4 w-4 ${
                project.isFavorite
                  ? 'fill-yellow-500 text-yellow-500'
                  : 'text-muted-foreground'
              }`}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleOpenEdit}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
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
      </div>

      {/* Status & Progress */}
      <div className="glass-card rounded-lg p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Label className="text-sm font-medium">الحالة</Label>
            <Badge
              variant="outline"
              className={`text-xs ${status?.color} ${status?.bgColor}`}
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
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>التقدم</span>
            <span>{status?.progress}%</span>
          </div>
          <Progress value={status?.progress} className="h-2" />
        </div>
      </div>

      {/* Description */}
      {project.description && (
        <div className="glass-card rounded-lg p-4">
          <h3 className="text-sm font-semibold mb-2">الوصف</h3>
          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {project.description}
          </p>
        </div>
      )}

      {/* Tools Used */}
      {project.tools.length > 0 && (
        <div className="glass-card rounded-lg p-4">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Wrench className="h-4 w-4" />
            الأدوات المستخدمة
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <Badge key={tool} variant="secondary" className="text-xs gap-1">
                <Wrench className="h-3 w-3" />
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      {(project.githubUrl || project.vercelUrl) && (
        <div className="glass-card rounded-lg p-4">
          <h3 className="text-sm font-semibold mb-3">الروابط</h3>
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-sm"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </a>
            )}
            {project.vercelUrl && (
              <a
                href={project.vercelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-sm"
              >
                <Globe className="h-4 w-4" />
                <span>Vercel</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* Timestamps */}
      <div className="glass-card rounded-lg p-4">
        <h3 className="text-sm font-semibold mb-3">المعلومات</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-4 w-4 shrink-0" />
            <div>
              <span className="block">تاريخ الإنشاء</span>
              <span className="text-foreground text-sm">
                {formatDate(project.createdAt)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-4 w-4 shrink-0" />
            <div>
              <span className="block">آخر تحديث</span>
              <span className="text-foreground text-sm">
                {formatDate(project.updatedAt)}
              </span>
            </div>
          </div>
        </div>
      </div>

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
