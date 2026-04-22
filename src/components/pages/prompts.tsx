'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Star,
  StarOff,
  MessageSquareText,
  Copy,
  Check,
  Pencil,
  Trash2,
  X,
  Tag,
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
  DialogTrigger,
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

export function PromptsPage() {
  const {
    prompts,
    addPrompt,
    updatePrompt,
    deletePrompt,
    togglePromptFavorite,
    navigateTo,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | null>(null);
  const [form, setForm] = useState<PromptFormData>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Prompt | null>(null);
  const [customCategory, setCustomCategory] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    prompts.forEach((p) => cats.add(p.category));
    DEFAULT_CATEGORIES.forEach((c) => cats.add(c));
    return ['الكل', ...Array.from(cats).filter(Boolean)];
  }, [prompts]);

  // Filtered prompts
  const filteredPrompts = useMemo(() => {
    return prompts.filter((prompt) => {
      const matchesSearch =
        !searchQuery ||
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesCategory =
        activeCategory === 'الكل' || prompt.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [prompts, searchQuery, activeCategory]);

  // Copy to clipboard
  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      toast.success('تم نسخ المطالبة بنجاح');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error('فشل في نسخ المطالبة');
    }
  };

  // Form handlers
  const handleOpenDialog = (prompt?: Prompt) => {
    if (prompt) {
      setEditingPrompt(prompt);
      const allCats = [...DEFAULT_CATEGORIES];
      setCustomCategory(!allCats.includes(prompt.category));
      setForm({
        title: prompt.title,
        category: prompt.category,
        content: prompt.content,
        tags: prompt.tags.join('، '),
      });
    } else {
      setEditingPrompt(null);
      setCustomCategory(false);
      setForm(emptyForm);
    }
    setDialogOpen(true);
  };

  const handleSubmit = () => {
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

    if (editingPrompt) {
      updatePrompt(editingPrompt.id, {
        title: form.title.trim(),
        category: form.category.trim() || 'أخرى',
        content: form.content.trim(),
        tags: tagsArray,
      });
      toast.success('تم تحديث المطالبة بنجاح');
    } else {
      addPrompt({
        title: form.title.trim(),
        category: form.category.trim() || 'أخرى',
        content: form.content.trim(),
        tags: tagsArray,
        isFavorite: false,
      });
      toast.success('تمت إضافة المطالبة بنجاح');
    }
    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deletePrompt(deleteTarget.id);
      toast.success('تم حذف المطالبة بنجاح');
      setDeleteTarget(null);
    }
  };

  return (
    <div className="page-transition space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <div className="flex items-center justify-center rounded-xl p-2 bg-primary/10">
              <MessageSquareText className="h-5 w-5 text-primary" />
            </div>
            المطالبات
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            مجموعة المطالبات الجاهزة للاستخدام مع الذكاء الاصطناعي
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus className="h-4 w-4" />
                إضافة مطالبة جديدة
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingPrompt ? 'تعديل المطالبة' : 'إضافة مطالبة جديدة'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="prompt-title">العنوان</Label>
                <Input
                  id="prompt-title"
                  placeholder="مثال: مطالبة مراجعة الكود"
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
                <Label htmlFor="prompt-content">المحتوى</Label>
                <Textarea
                  id="prompt-content"
                  placeholder="اكتب المطالبة هنا..."
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  rows={8}
                  className="font-mono text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prompt-tags">
                  <span className="flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" />
                    الوسوم (مفصولة بفواصل)
                  </span>
                </Label>
                <Input
                  id="prompt-tags"
                  placeholder="مثال: GPT، كود، مراجعة"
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
                <Button onClick={handleSubmit}>
                  {editingPrompt ? 'تحديث' : 'إضافة'}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search & Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="البحث في المطالبات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 glass-card"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={activeCategory === cat ? 'default' : 'outline'}
              className="cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>
      </div>

      {/* Prompts Grid */}
      <AnimatePresence mode="popLayout">
        {filteredPrompts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="rounded-2xl bg-muted/30 p-4 mb-4">
              <MessageSquareText className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <p className="text-lg text-muted-foreground font-medium">
              {prompts.length === 0
                ? 'لا توجد مطالبات بعد'
                : 'لا توجد نتائج مطابقة'}
            </p>
            {prompts.length === 0 && (
              <p className="text-sm text-muted-foreground/60 mt-1">
                أضف أول مطالبة لتبدأ
              </p>
            )}
            {prompts.length === 0 && (
              <Button
                variant="outline"
                className="mt-4 gap-2"
                onClick={() => handleOpenDialog()}
              >
                <Plus className="h-4 w-4" />
                إضافة مطالبة جديدة
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredPrompts.map((prompt) => (
              <motion.div
                key={prompt.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <div className="glass-card premium-border rounded-xl p-4 h-full flex flex-col gap-3 relative group hover-lift">
                  {/* Actions row */}
                  <div className="flex items-start justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {prompt.category || 'أخرى'}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <motion.div whileTap={{ scale: 0.9 }}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopy(prompt.id, prompt.content);
                          }}
                          title="نسخ"
                        >
                          {copiedId === prompt.id ? (
                            <motion.div
                              initial={{ scale: 0.5 }}
                              animate={{ scale: 1 }}
                            >
                              <Check className="h-4 w-4 text-green-500" />
                            </motion.div>
                          ) : (
                            <Copy className="h-4 w-4 text-muted-foreground" />
                          )}
                        </Button>
                      </motion.div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePromptFavorite(prompt.id);
                        }}
                      >
                        {prompt.isFavorite ? (
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        ) : (
                          <StarOff className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDialog(prompt);
                        }}
                      >
                        <Pencil className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteTarget(prompt);
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>

                  {/* Card body - clickable */}
                  <div
                    className="flex-1 cursor-pointer"
                    onClick={() => navigateTo('prompt-detail', prompt.id)}
                  >
                    <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                      {prompt.title}
                      {prompt.isFavorite && (
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                      )}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 font-mono">
                      {prompt.content || 'لا يوجد محتوى'}
                    </p>
                  </div>

                  {/* Tags */}
                  {prompt.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {prompt.tags.map((tag) => (
                        <span key={tag} className="tag-badge">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>حذف المطالبة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف المطالبة &quot;{deleteTarget?.title}&quot؛؟ لا يمكن التراجع
              عن هذا الإجراء.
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
