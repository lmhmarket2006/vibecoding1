'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  StarOff,
  ExternalLink,
  Pencil,
  Trash2,
  Globe,
  Calendar,
  Tag,
  X,
  Plus,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '@/store/app-store';
import type { Tool } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
} from '@/components/ui/alert-dialog';

const DEFAULT_CATEGORIES = [
  'أطر عمل',
  'أدوات تطوير',
  'ذكاء اصطناعي',
  'تصميم',
  'إدارة مشروع',
  'أخرى',
];

interface ToolFormData {
  name: string;
  url: string;
  category: string;
  description: string;
  tags: string;
}

const emptyForm: ToolFormData = {
  name: '',
  url: '',
  category: '',
  description: '',
  tags: '',
};

export function ToolDetailPage() {
  const {
    tools,
    selectedItemId,
    updateTool,
    deleteTool,
    toggleToolFavorite,
    navigateTo,
  } = useAppStore();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<ToolFormData>(emptyForm);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [customCategory, setCustomCategory] = useState(false);

  const tool = useMemo(
    () => tools.find((t) => t.id === selectedItemId),
    [tools, selectedItemId]
  );

  if (!tool) {
    return (
      <div className="page-transition flex flex-col items-center justify-center py-20 text-center">
        <Globe className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <p className="text-lg text-muted-foreground">لم يتم العثور على الأداة</p>
        <Button
          variant="outline"
          className="mt-4 gap-2"
          onClick={() => navigateTo('tools')}
        >
          <ArrowRight className="h-4 w-4" />
          العودة للأدوات
        </Button>
      </div>
    );
  }

  const handleOpenEdit = () => {
    const allCats = [...DEFAULT_CATEGORIES];
    setCustomCategory(!allCats.includes(tool.category));
    setForm({
      name: tool.name,
      url: tool.url,
      category: tool.category,
      description: tool.description,
      tags: tool.tags.join('، '),
    });
    setDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!form.name.trim()) {
      toast.error('يرجى إدخال اسم الأداة');
      return;
    }
    if (!form.url.trim()) {
      toast.error('يرجى إدخال رابط الأداة');
      return;
    }

    const tagsArray = form.tags
      .split(/[,،]/)
      .map((t) => t.trim())
      .filter(Boolean);

    updateTool(tool.id, {
      name: form.name.trim(),
      url: form.url.trim(),
      category: form.category.trim() || 'أخرى',
      description: form.description.trim(),
      tags: tagsArray,
    });
    toast.success('تم تحديث الأداة بنجاح');
    setDialogOpen(false);
  };

  const handleDelete = () => {
    deleteTool(tool.id);
    toast.success('تم حذف الأداة بنجاح');
    setDeleteOpen(false);
    navigateTo('tools');
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="page-transition space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        className="gap-2 text-muted-foreground"
        onClick={() => navigateTo('tools')}
      >
        <ArrowRight className="h-4 w-4" />
        العودة للأدوات
      </Button>

      {/* Tool Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-xl p-6 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{tool.name}</h1>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => toggleToolFavorite(tool.id)}
              >
                {tool.isFavorite ? (
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                ) : (
                  <StarOff className="h-5 w-5 text-muted-foreground" />
                )}
              </Button>
            </div>
            <Badge variant="secondary">{tool.category || 'أخرى'}</Badge>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleOpenEdit}
            >
              <Pencil className="h-4 w-4" />
              تعديل
            </Button>
            <Button
              variant="destructive"
              className="gap-2"
              onClick={() => setDeleteOpen(true)}
            >
              <Trash2 className="h-4 w-4" />
              حذف
            </Button>
          </div>
        </div>

        {/* URL */}
        <div className="space-y-1">
          <Label className="flex items-center gap-1 text-muted-foreground">
            <Globe className="h-3.5 w-3.5" />
            الرابط
          </Label>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline text-sm flex items-center gap-1 break-all"
            dir="ltr"
          >
            {tool.url}
            <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
          </a>
        </div>

        {/* Description */}
        {tool.description && (
          <div className="space-y-1">
            <Label className="text-muted-foreground">الوصف</Label>
            <p className="text-sm leading-relaxed">{tool.description}</p>
          </div>
        )}

        {/* Tags */}
        {tool.tags.length > 0 && (
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-muted-foreground">
              <Tag className="h-3.5 w-3.5" />
              الوسوم
            </Label>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <span key={tag} className="tag-badge">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Timestamp */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground pt-2 border-t border-border/50">
          <Calendar className="h-3.5 w-3.5" />
          <span>آخر تحديث: {formatDate(tool.updatedAt)}</span>
        </div>
      </motion.div>

      {/* Open Tool Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Button asChild className="w-full gap-2 py-6 text-base">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="h-5 w-5" />
            فتح الأداة
          </a>
        </Button>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>تعديل الأداة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="edit-tool-name">اسم الأداة</Label>
              <Input
                id="edit-tool-name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tool-url">الرابط</Label>
              <Input
                id="edit-tool-url"
                value={form.url}
                onChange={(e) =>
                  setForm({ ...form, url: e.target.value })
                }
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label>التصنيف</Label>
              {customCategory ? (
                <div className="flex gap-2">
                  <Input
                    placeholder="أدخل التصنيف"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setCustomCategory(false);
                      setForm({ ...form, category: '' });
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {DEFAULT_CATEGORIES.map((cat) => (
                    <Badge
                      key={cat}
                      variant={
                        form.category === cat ? 'default' : 'outline'
                      }
                      className="cursor-pointer"
                      onClick={() =>
                        setForm({ ...form, category: cat })
                      }
                    >
                      {cat}
                    </Badge>
                  ))}
                  <Badge
                    variant="outline"
                    className="cursor-pointer border-dashed"
                    onClick={() => {
                      setCustomCategory(true);
                      setForm({ ...form, category: '' });
                    }}
                  >
                    + تصنيف مخصص
                  </Badge>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tool-desc">الوصف</Label>
              <Textarea
                id="edit-tool-desc"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tool-tags">
                <span className="flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5" />
                  الوسوم (مفصولة بفواصل)
                </span>
              </Label>
              <Input
                id="edit-tool-tags"
                value={form.tags}
                onChange={(e) =>
                  setForm({ ...form, tags: e.target.value })
                }
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                إلغاء
              </Button>
              <Button onClick={handleUpdate}>تحديث</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>حذف الأداة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف الأداة &quot;{tool.name}&quot؛؟ لا يمكن التراجع عن هذا
              الإجراء.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
