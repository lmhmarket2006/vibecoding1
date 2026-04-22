'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  ExternalLink,
  Pencil,
  Trash2,
  Globe,
  Calendar,
  Tag,
  X,
  Wrench,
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
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-center rounded-xl p-3 bg-muted/50 mb-4">
            <Wrench className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <p className="text-lg text-muted-foreground">لم يتم العثور على الأداة</p>
          <Button
            variant="outline"
            className="mt-4 gap-2 hover-lift"
            onClick={() => navigateTo('tools')}
          >
            <ArrowRight className="h-4 w-4" />
            العودة للأدوات
          </Button>
        </motion.div>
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
          onClick={() => navigateTo('tools')}
        >
          <ArrowRight className="h-4 w-4" />
          <span className="text-sm">العودة للأدوات</span>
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
          <Wrench className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">{tool.name}</h1>
          <p className="text-sm text-muted-foreground">{tool.category || 'أخرى'}</p>
        </div>
        <motion.div whileTap={{ scale: 0.85 }} className="shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => toggleToolFavorite(tool.id)}
          >
            <Star
              className={`h-5 w-5 transition-colors ${
                tool.isFavorite
                  ? 'text-yellow-500 fill-yellow-500'
                  : 'text-muted-foreground'
              }`}
            />
          </Button>
        </motion.div>
      </motion.div>

      {/* Category & Tags */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="glass-card premium-border rounded-xl p-5"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-muted-foreground">التصنيف والوسوم</h3>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary">{tool.category || 'أخرى'}</Badge>
        </div>
        {tool.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="tag-badge hover:bg-primary/10 transition-colors cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>

      {/* URL Section */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="glass-card premium-border rounded-xl p-5"
      >
        <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-1.5">
          <Globe className="h-3.5 w-3.5" />
          الرابط
        </h3>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline text-sm flex items-center gap-1.5 break-all"
          dir="ltr"
        >
          {tool.url}
          <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
        </a>
      </motion.div>

      {/* Description */}
      {tool.description && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="glass-card premium-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">الوصف</h3>
          <p className="text-sm leading-relaxed text-foreground/90">{tool.description}</p>
        </motion.div>
      )}

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.3 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <motion.div whileTap={{ scale: 0.97 }} className="flex-1">
          <Button asChild className="w-full gap-2 py-5.5 text-base hover-lift">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4.5 w-4.5" />
              فتح الأداة
            </a>
          </Button>
        </motion.div>
        <div className="flex gap-2">
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              className="gap-2 glass-card hover-lift"
              onClick={handleOpenEdit}
            >
              <Pencil className="h-4 w-4" />
              <span className="hidden sm:inline">تعديل</span>
            </Button>
          </motion.div>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              variant="destructive"
              className="gap-2 glass-card"
              onClick={() => setDeleteOpen(true)}
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">حذف</span>
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Updated Timestamp */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
        className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground/60 pb-4"
      >
        <Calendar className="h-3 w-3" />
        <span>آخر تحديث: {formatDate(tool.updatedAt)}</span>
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
    </motion.div>
  );
}
