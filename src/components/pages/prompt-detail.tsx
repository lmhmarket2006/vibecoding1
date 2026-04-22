'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Copy,
  Check,
  Pencil,
  Trash2,
  MessageSquareText,
  Calendar,
  Tag,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '@/store/app-store';
import type { Prompt } from '@/types';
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
  'تطوير',
  'كتابة',
  'تصميم',
  'تسويق',
  'تحليل بيانات',
  'أخرى',
];

interface PromptFormData {
  title: string;
  category: string;
  content: string;
  tags: string;
}

const emptyForm: PromptFormData = {
  title: '',
  category: '',
  content: '',
  tags: '',
};

export function PromptDetailPage() {
  const {
    prompts,
    selectedItemId,
    updatePrompt,
    deletePrompt,
    togglePromptFavorite,
    navigateTo,
  } = useAppStore();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<PromptFormData>(emptyForm);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [customCategory, setCustomCategory] = useState(false);
  const [copied, setCopied] = useState(false);

  const prompt = useMemo(
    () => prompts.find((p) => p.id === selectedItemId),
    [prompts, selectedItemId]
  );

  if (!prompt) {
    return (
      <div className="page-transition flex flex-col items-center justify-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-center rounded-xl p-3 bg-muted/50 mb-4">
            <MessageSquareText className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <p className="text-lg text-muted-foreground">لم يتم العثور على المطالبة</p>
          <Button
            variant="outline"
            className="mt-4 gap-2 hover-lift"
            onClick={() => navigateTo('prompts')}
          >
            <ArrowRight className="h-4 w-4" />
            العودة للمطالبات
          </Button>
        </motion.div>
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopied(true);
      toast.success('تم نسخ المطالبة بنجاح');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('فشل في نسخ المطالبة');
    }
  };

  const handleOpenEdit = () => {
    const allCats = [...DEFAULT_CATEGORIES];
    setCustomCategory(!allCats.includes(prompt.category));
    setForm({
      title: prompt.title,
      category: prompt.category,
      content: prompt.content,
      tags: prompt.tags.join('، '),
    });
    setDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!form.title.trim()) {
      toast.error('يرجى إدخال عنوان المطالبة');
      return;
    }
    if (!form.content.trim()) {
      toast.error('يرجى إدخال محتوى المطالبة');
      return;
    }

    const tagsArray = form.tags
      .split(/[,،]/)
      .map((t) => t.trim())
      .filter(Boolean);

    updatePrompt(prompt.id, {
      title: form.title.trim(),
      category: form.category.trim() || 'أخرى',
      content: form.content.trim(),
      tags: tagsArray,
    });
    toast.success('تم تحديث المطالبة بنجاح');
    setDialogOpen(false);
  };

  const handleDelete = () => {
    deletePrompt(prompt.id);
    toast.success('تم حذف المطالبة بنجاح');
    setDeleteOpen(false);
    navigateTo('prompts');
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
          onClick={() => navigateTo('prompts')}
        >
          <ArrowRight className="h-4 w-4" />
          <span className="text-sm">العودة للمطالبات</span>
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
          <MessageSquareText className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">{prompt.title}</h1>
          <p className="text-sm text-muted-foreground">{prompt.category || 'أخرى'}</p>
        </div>
        <motion.div whileTap={{ scale: 0.85 }} className="shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => togglePromptFavorite(prompt.id)}
          >
            <Star
              className={`h-5 w-5 transition-colors ${
                prompt.isFavorite
                  ? 'fill-yellow-500 text-yellow-500'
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
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">التصنيف والوسوم</h3>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary">{prompt.category || 'أخرى'}</Badge>
        </div>
        {prompt.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {prompt.tags.map((tag) => (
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

      {/* Prompt Content */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="glass-card premium-border rounded-xl p-5"
      >
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">المحتوى</h3>
        <div className="bg-muted/30 rounded-lg p-4 max-h-96 overflow-y-auto border border-border/20">
          <pre className="text-sm leading-relaxed whitespace-pre-wrap font-mono text-foreground/90">
            {prompt.content}
          </pre>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <motion.div whileTap={{ scale: 0.97 }} className="flex-1">
          <Button
            onClick={handleCopy}
            className={`w-full gap-2 py-5.5 text-base hover-lift ${copied ? 'bg-green-600 hover:bg-green-600' : ''}`}
          >
            {copied ? (
              <>
                <Check className="h-4.5 w-4.5" />
                تم النسخ بنجاح!
              </>
            ) : (
              <>
                <Copy className="h-4.5 w-4.5" />
                نسخ المطالبة
              </>
            )}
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
        transition={{ delay: 0.25, duration: 0.3 }}
        className="flex flex-col sm:flex-row gap-4 text-xs text-muted-foreground/60 pb-4"
      >
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3 w-3" />
          <span>تاريخ الإنشاء: {formatDate(prompt.createdAt)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3 w-3" />
          <span>آخر تحديث: {formatDate(prompt.updatedAt)}</span>
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>تعديل المطالبة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="edit-prompt-title">العنوان</Label>
              <Input
                id="edit-prompt-title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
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
              <Label htmlFor="edit-prompt-content">المحتوى</Label>
              <Textarea
                id="edit-prompt-content"
                value={form.content}
                onChange={(e) =>
                  setForm({ ...form, content: e.target.value })
                }
                rows={8}
                className="font-mono text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-prompt-tags">
                <span className="flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5" />
                  الوسوم (مفصولة بفواصل)
                </span>
              </Label>
              <Input
                id="edit-prompt-tags"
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
            <AlertDialogTitle>حذف المطالبة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف المطالبة &quot;{prompt.title}&quot؛؟ لا يمكن التراجع عن هذا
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
