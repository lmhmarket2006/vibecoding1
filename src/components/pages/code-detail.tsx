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
  Code2,
  Calendar,
  Tag,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '@/store/app-store';
import type { CodeSnippet } from '@/types';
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

const LANGUAGE_OPTIONS = [
  'JavaScript',
  'TypeScript',
  'CSS',
  'Python',
  'HTML',
  'Java',
  'C#',
  'C++',
  'Go',
  'Rust',
  'Ruby',
  'PHP',
  'Swift',
  'Kotlin',
  'SQL',
  'Shell',
  'YAML',
  'JSON',
  'Other',
];

interface CodeFormData {
  title: string;
  language: string;
  code: string;
  description: string;
  tags: string;
}

const emptyForm: CodeFormData = {
  title: '',
  language: '',
  code: '',
  description: '',
  tags: '',
};

export function CodeDetailPage() {
  const {
    codes,
    selectedItemId,
    updateCode,
    deleteCode,
    toggleCodeFavorite,
    navigateTo,
  } = useAppStore();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<CodeFormData>(emptyForm);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [customLanguage, setCustomLanguage] = useState(false);
  const [copied, setCopied] = useState(false);

  const code = useMemo(
    () => codes.find((c) => c.id === selectedItemId),
    [codes, selectedItemId]
  );

  if (!code) {
    return (
      <div className="page-transition flex flex-col items-center justify-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-center rounded-xl p-3 bg-muted/50 mb-4">
            <Code2 className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <p className="text-lg text-muted-foreground">لم يتم العثور على الكود</p>
          <Button
            variant="outline"
            className="mt-4 gap-2 hover-lift"
            onClick={() => navigateTo('codes')}
          >
            <ArrowRight className="h-4 w-4" />
            العودة للأكواد
          </Button>
        </motion.div>
      </div>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.code);
      setCopied(true);
      toast.success('تم نسخ الكود بنجاح');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('فشل في نسخ الكود');
    }
  };

  const handleOpenEdit = () => {
    const isCustom = !LANGUAGE_OPTIONS.includes(code.language);
    setCustomLanguage(isCustom);
    setForm({
      title: code.title,
      language: code.language,
      code: code.code,
      description: code.description,
      tags: code.tags.join('، '),
    });
    setDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!form.title.trim()) {
      toast.error('يرجى إدخال عنوان الكود');
      return;
    }
    if (!form.code.trim()) {
      toast.error('يرجى إدخال الكود');
      return;
    }

    const tagsArray = form.tags
      .split(/[,،]/)
      .map((t) => t.trim())
      .filter(Boolean);

    updateCode(code.id, {
      title: form.title.trim(),
      language: form.language.trim() || 'Other',
      code: form.code,
      description: form.description.trim(),
      tags: tagsArray,
    });
    toast.success('تم تحديث الكود بنجاح');
    setDialogOpen(false);
  };

  const handleDelete = () => {
    deleteCode(code.id);
    toast.success('تم حذف الكود بنجاح');
    setDeleteOpen(false);
    navigateTo('codes');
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
          onClick={() => navigateTo('codes')}
        >
          <ArrowRight className="h-4 w-4" />
          <span className="text-sm">العودة للأكواد</span>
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
          <Code2 className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">{code.title}</h1>
          <p className="text-sm text-muted-foreground">{code.language || 'Other'}</p>
        </div>
        <Badge variant="secondary">{code.language || 'Other'}</Badge>
        <motion.div whileTap={{ scale: 0.85 }} className="shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => toggleCodeFavorite(code.id)}
          >
            <Star
              className={`h-5 w-5 transition-colors ${
                code.isFavorite
                  ? 'fill-yellow-500 text-yellow-500'
                  : 'text-muted-foreground'
              }`}
            />
          </Button>
        </motion.div>
      </motion.div>

      {/* Description */}
      {code.description && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="glass-card premium-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">الوصف</h3>
          <p className="text-sm leading-relaxed text-foreground/90">{code.description}</p>
        </motion.div>
      )}

      {/* Code Block */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="glass-card premium-border rounded-xl p-5"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5" />
            الكود
          </h3>
          <motion.div whileTap={{ scale: 0.97 }}>
            <Button
              variant="outline"
              size="sm"
              className={`gap-1.5 h-8 text-xs ${copied ? 'border-green-500/50 text-green-600' : ''}`}
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  تم النسخ
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  نسخ
                </>
              )}
            </Button>
          </motion.div>
        </div>
        <div className="bg-muted/30 rounded-lg p-4 max-h-96 overflow-y-auto border border-border/20">
          <pre
            className="text-sm leading-relaxed whitespace-pre-wrap font-mono text-foreground/90"
            dir="ltr"
          >
            {code.code}
          </pre>
        </div>
      </motion.div>

      {/* Tags */}
      {code.tags.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="glass-card premium-border rounded-xl p-5"
        >
          <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5" />
            الوسوم
          </h3>
          <div className="flex flex-wrap gap-2">
            {code.tags.map((tag) => (
              <span
                key={tag}
                className="tag-badge hover:bg-primary/10 transition-colors cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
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
                نسخ الكود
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
        transition={{ delay: 0.3, duration: 0.3 }}
        className="flex flex-col sm:flex-row gap-4 text-xs text-muted-foreground/60 pb-4"
      >
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3 w-3" />
          <span>تاريخ الإنشاء: {formatDate(code.createdAt)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3 w-3" />
          <span>آخر تحديث: {formatDate(code.updatedAt)}</span>
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>تعديل الكود</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="edit-code-title">العنوان</Label>
              <Input
                id="edit-code-title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-code-language">اللغة</Label>
              {customLanguage ? (
                <div className="flex gap-2">
                  <Input
                    id="edit-code-language"
                    placeholder="أدخل اسم اللغة"
                    value={form.language}
                    onChange={(e) =>
                      setForm({ ...form, language: e.target.value })
                    }
                    dir="ltr"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setCustomLanguage(false);
                      setForm({ ...form, language: '' });
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {LANGUAGE_OPTIONS.slice(0, 9).map((lang) => (
                    <Badge
                      key={lang}
                      variant={
                        form.language === lang ? 'default' : 'outline'
                      }
                      className="cursor-pointer"
                      onClick={() =>
                        setForm({ ...form, language: lang })
                      }
                    >
                      {lang}
                    </Badge>
                  ))}
                  <Badge
                    variant="outline"
                    className="cursor-pointer border-dashed"
                    onClick={() => {
                      setCustomLanguage(true);
                      setForm({ ...form, language: '' });
                    }}
                  >
                    + أخرى
                  </Badge>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-code-code">الكود</Label>
              <Textarea
                id="edit-code-code"
                value={form.code}
                onChange={(e) =>
                  setForm({ ...form, code: e.target.value })
                }
                rows={8}
                className="font-mono text-sm"
                dir="ltr"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-code-desc">الوصف</Label>
              <Textarea
                id="edit-code-desc"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-code-tags">
                <span className="flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5" />
                  الوسوم (مفصولة بفواصل)
                </span>
              </Label>
              <Input
                id="edit-code-tags"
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
            <AlertDialogTitle>حذف الكود</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف الكود &quot;{code.title}&quot؛؟ لا يمكن التراجع عن هذا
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
