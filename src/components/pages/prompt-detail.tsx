'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  StarOff,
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
        <MessageSquareText className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <p className="text-lg text-muted-foreground">لم يتم العثور على المطالبة</p>
        <Button
          variant="outline"
          className="mt-4 gap-2"
          onClick={() => navigateTo('prompts')}
        >
          <ArrowRight className="h-4 w-4" />
          العودة للمطالبات
        </Button>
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
    <div className="page-transition space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        className="gap-2 text-muted-foreground"
        onClick={() => navigateTo('prompts')}
      >
        <ArrowRight className="h-4 w-4" />
        العودة للمطالبات
      </Button>

      {/* Prompt Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-xl p-6 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{prompt.title}</h1>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => togglePromptFavorite(prompt.id)}
              >
                {prompt.isFavorite ? (
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                ) : (
                  <StarOff className="h-5 w-5 text-muted-foreground" />
                )}
              </Button>
            </div>
            <Badge variant="secondary">{prompt.category || 'أخرى'}</Badge>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="outline"
              className="gap-2"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? 'تم النسخ' : 'نسخ المطالبة'}
            </Button>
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

        {/* Prompt Content */}
        <div className="space-y-2">
          <Label className="text-muted-foreground">المحتوى</Label>
          <div className="glass-card rounded-lg p-4 max-h-96 overflow-y-auto">
            <pre className="text-sm leading-relaxed whitespace-pre-wrap font-mono text-foreground">
              {prompt.content}
            </pre>
          </div>
        </div>

        {/* Tags */}
        {prompt.tags.length > 0 && (
          <div className="space-y-2">
            <Label className="flex items-center gap-1 text-muted-foreground">
              <Tag className="h-3.5 w-3.5" />
              الوسوم
            </Label>
            <div className="flex flex-wrap gap-2">
              {prompt.tags.map((tag) => (
                <span key={tag} className="tag-badge">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Timestamps */}
        <div className="flex flex-col sm:flex-row gap-4 text-xs text-muted-foreground pt-2 border-t border-border/50">
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>تاريخ الإنشاء: {formatDate(prompt.createdAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>آخر تحديث: {formatDate(prompt.updatedAt)}</span>
          </div>
        </div>
      </motion.div>

      {/* Copy Button - Standalone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Button
          onClick={handleCopy}
          className="w-full gap-2 py-6 text-base"
          variant="outline"
        >
          {copied ? (
            <>
              <Check className="h-5 w-5 text-green-500" />
              تم النسخ بنجاح!
            </>
          ) : (
            <>
              <Copy className="h-5 w-5" />
              نسخ المطالبة
            </>
          )}
        </Button>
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
    </div>
  );
}
