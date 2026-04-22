'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Star,
  StarOff,
  Code2,
  Pencil,
  Trash2,
  Copy,
  Check,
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
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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

const LANGUAGE_TABS = [
  'الكل',
  'JavaScript',
  'TypeScript',
  'CSS',
  'Python',
  'HTML',
  'Other',
];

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

export function CodesPage() {
  const {
    codes,
    addCode,
    updateCode,
    deleteCode,
    toggleCodeFavorite,
    navigateTo,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeLanguage, setActiveLanguage] = useState('الكل');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<CodeSnippet | null>(null);
  const [form, setForm] = useState<CodeFormData>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<CodeSnippet | null>(null);
  const [customLanguage, setCustomLanguage] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered codes
  const filteredCodes = useMemo(() => {
    return codes.filter((code) => {
      const matchesSearch =
        !searchQuery ||
        code.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        code.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        code.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        code.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesLanguage =
        activeLanguage === 'الكل' || code.language === activeLanguage;
      return matchesSearch && matchesLanguage;
    });
  }, [codes, searchQuery, activeLanguage]);

  // Form handlers
  const handleOpenDialog = (code?: CodeSnippet) => {
    if (code) {
      setEditingCode(code);
      const isCustom = !LANGUAGE_OPTIONS.includes(code.language);
      setCustomLanguage(isCustom);
      setForm({
        title: code.title,
        language: code.language,
        code: code.code,
        description: code.description,
        tags: code.tags.join('، '),
      });
    } else {
      setEditingCode(null);
      setCustomLanguage(false);
      setForm(emptyForm);
    }
    setDialogOpen(true);
  };

  const handleSubmit = () => {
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

    if (editingCode) {
      updateCode(editingCode.id, {
        title: form.title.trim(),
        language: form.language.trim() || 'Other',
        code: form.code,
        description: form.description.trim(),
        tags: tagsArray,
      });
      toast.success('تم تحديث الكود بنجاح');
    } else {
      addCode({
        title: form.title.trim(),
        language: form.language.trim() || 'Other',
        code: form.code,
        description: form.description.trim(),
        tags: tagsArray,
        isFavorite: false,
      });
      toast.success('تمت إضافة الكود بنجاح');
    }
    setDialogOpen(false);
  };

  const handleCopy = async (code: CodeSnippet) => {
    try {
      await navigator.clipboard.writeText(code.code);
      setCopiedId(code.id);
      toast.success('تم نسخ الكود بنجاح');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error('فشل في نسخ الكود');
    }
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deleteCode(deleteTarget.id);
      toast.success('تم حذف الكود بنجاح');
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
              <Code2 className="h-5 w-5 text-primary" />
            </div>
            اكوادي
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            إدارة和组织 قصاصات الكود المفضلة لديك
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus className="h-4 w-4" />
                إضافة كود جديد
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingCode ? 'تعديل الكود' : 'إضافة كود جديد'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="code-title">العنوان</Label>
                <Input
                  id="code-title"
                  placeholder="مثال: دالة التحقق من الإيميل"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code-language">اللغة</Label>
                {customLanguage ? (
                  <div className="flex gap-2">
                    <Input
                      id="code-language"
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
                <Label htmlFor="code-code">الكود</Label>
                <Textarea
                  id="code-code"
                  placeholder="الصق الكود هنا..."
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
                <Label htmlFor="code-desc">الوصف</Label>
                <Textarea
                  id="code-desc"
                  placeholder="وصف مختصر للكود..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code-tags">
                  <span className="flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" />
                    الوسوم (مفصولة بفواصل)
                  </span>
                </Label>
                <Input
                  id="code-tags"
                  placeholder="مثال: تحقق، إيميل، regex"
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
                  {editingCode ? 'تحديث' : 'إضافة'}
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
            placeholder="البحث في الأكواد..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 glass-card"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {LANGUAGE_TABS.map((lang) => (
            <Badge
              key={lang}
              variant={activeLanguage === lang ? 'default' : 'outline'}
              className="cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
              onClick={() => setActiveLanguage(lang)}
            >
              {lang}
            </Badge>
          ))}
        </div>
      </div>

      {/* Codes Grid */}
      <AnimatePresence mode="popLayout">
        {filteredCodes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="rounded-2xl bg-muted/30 p-4 mb-4">
              <Code2 className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <p className="text-lg text-muted-foreground font-medium">
              {codes.length === 0
                ? 'لا توجد أكواد بعد'
                : 'لا توجد نتائج مطابقة'}
            </p>
            {codes.length === 0 && (
              <p className="text-sm text-muted-foreground/60 mt-1">
                أضف أول قصاصة كود لتبدأ
              </p>
            )}
            {codes.length === 0 && (
              <Button
                variant="outline"
                className="mt-4 gap-2"
                onClick={() => handleOpenDialog()}
              >
                <Plus className="h-4 w-4" />
                إضافة كود جديد
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredCodes.map((code) => (
              <motion.div
                key={code.id}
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
                      {code.language || 'Other'}
                    </Badge>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopy(code);
                        }}
                      >
                        {copiedId === code.id ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCodeFavorite(code.id);
                        }}
                      >
                        {code.isFavorite ? (
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        ) : (
                          <StarOff className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDialog(code);
                        }}
                      >
                        <Pencil className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDeleteTarget(code);
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>

                  {/* Card body - clickable */}
                  <div
                    className="flex-1 cursor-pointer"
                    onClick={() => navigateTo('code-detail', code.id)}
                  >
                    <h3 className="font-semibold text-sm flex items-center gap-2 mb-2">
                      {code.title}
                      {code.isFavorite && (
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                      )}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                      {code.description || 'لا يوجد وصف'}
                    </p>
                  </div>

                  {/* Tags */}
                  {code.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {code.tags.map((tag) => (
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
            <AlertDialogTitle>حذف الكود</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف الكود &quot;{deleteTarget?.title}&quot؛؟ لا يمكن التراجع عن
              هذا الإجراء.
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
