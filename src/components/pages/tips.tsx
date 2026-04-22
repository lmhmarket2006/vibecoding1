'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Star,
  StarOff,
  Lightbulb,
  Pencil,
  Trash2,
  Tag,
  Keyboard,
  Code,
  GitBranch,
  TestTube,
  Zap,
  Shield,
  Layout,
  Users,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '@/store/app-store';
import type { Tip } from '@/types';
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

const CATEGORY_TABS = [
  'الكل',
  'إنتاجية',
  'كتابة كود',
  'أداء',
  'أمان',
  'تعلم',
];

const CATEGORY_COLORS: Record<string, string> = {
  'إنتاجية': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  'كتابة كود': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  'أداء': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  'أمان': 'bg-red-500/10 text-red-600 border-red-500/20',
  'تعلم': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
};

const ICON_OPTIONS = [
  { value: 'Keyboard', label: 'لوحة المفاتيح' },
  { value: 'Code', label: 'كود' },
  { value: 'GitBranch', label: 'جيت' },
  { value: 'TestTube', label: 'تجربة' },
  { value: 'Zap', label: 'سرعة' },
  { value: 'Shield', label: 'حماية' },
  { value: 'Layout', label: 'تصميم' },
  { value: 'Users', label: 'فريق' },
  { value: 'Lightbulb', label: 'فكرة' },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Keyboard,
  Code,
  GitBranch,
  TestTube,
  Zap,
  Shield,
  Layout,
  Users,
  Lightbulb,
};

interface TipFormData {
  title: string;
  content: string;
  category: string;
  icon: string;
}

const emptyForm: TipFormData = {
  title: '',
  content: '',
  category: '',
  icon: 'Lightbulb',
};

export function TipsPage() {
  const { tips, addTip, updateTip, deleteTip, toggleTipFavorite, navigateTo } =
    useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTip, setEditingTip] = useState<Tip | null>(null);
  const [form, setForm] = useState<TipFormData>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Tip | null>(null);

  // Filtered tips
  const filteredTips = useMemo(() => {
    return tips.filter((tip) => {
      const matchesSearch =
        !searchQuery ||
        tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tip.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'الكل' || tip.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [tips, searchQuery, activeCategory]);

  // Form handlers
  const handleOpenDialog = (tip?: Tip) => {
    if (tip) {
      setEditingTip(tip);
      setForm({
        title: tip.title,
        content: tip.content,
        category: tip.category,
        icon: tip.icon,
      });
    } else {
      setEditingTip(null);
      setForm(emptyForm);
    }
    setDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!form.title.trim()) {
      toast.error('يرجى إدخال عنوان النصيحة');
      return;
    }
    if (!form.content.trim()) {
      toast.error('يرجى إدخال محتوى النصيحة');
      return;
    }

    if (editingTip) {
      updateTip(editingTip.id, {
        title: form.title.trim(),
        content: form.content.trim(),
        category: form.category.trim() || 'تعلم',
        icon: form.icon || 'Lightbulb',
      });
      toast.success('تم تحديث النصيحة بنجاح');
    } else {
      addTip({
        title: form.title.trim(),
        content: form.content.trim(),
        category: form.category.trim() || 'تعلم',
        icon: form.icon || 'Lightbulb',
        isFavorite: false,
      });
      toast.success('تمت إضافة النصيحة بنجاح');
    }
    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deleteTip(deleteTarget.id);
      toast.success('تم حذف النصيحة بنجاح');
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
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>
            نصائح ومراجع
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            نصائح وملاحظات مفيدة لتطوير مهاراتك
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus className="h-4 w-4" />
                إضافة نصيحة جديدة
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingTip ? 'تعديل النصيحة' : 'إضافة نصيحة جديدة'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="tip-title">العنوان</Label>
                <Input
                  id="tip-title"
                  placeholder="مثال: تنظيف الكود القديم"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tip-category">التصنيف</Label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORY_TABS.filter((c) => c !== 'الكل').map((cat) => (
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
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tip-content">المحتوى</Label>
                <Textarea
                  id="tip-content"
                  placeholder="اكتب النصيحة أو الملاحظة هنا..."
                  value={form.content}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value })
                  }
                  rows={6}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tip-icon">الأيقونة</Label>
                <Select
                  value={form.icon}
                  onValueChange={(value) =>
                    setForm({ ...form, icon: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="اختر أيقونة" />
                  </SelectTrigger>
                  <SelectContent>
                    {ICON_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <span className="flex items-center gap-2">
                          {opt.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                >
                  إلغاء
                </Button>
                <Button onClick={handleSubmit}>
                  {editingTip ? 'تحديث' : 'إضافة'}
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
            placeholder="البحث في النصائح..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 glass-card"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((cat) => (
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

      {/* Tips Grid */}
      <AnimatePresence mode="popLayout">
        {filteredTips.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="rounded-2xl bg-muted/30 p-4 mb-4">
              <Lightbulb className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <p className="text-lg text-muted-foreground font-medium">
              {tips.length === 0
                ? 'لا توجد نصائح بعد'
                : 'لا توجد نتائج مطابقة'}
            </p>
            {tips.length === 0 && (
              <p className="text-sm text-muted-foreground/60 mt-1">
                أضف أول نصيحة لتبدأ
              </p>
            )}
            {tips.length === 0 && (
              <Button
                variant="outline"
                className="mt-4 gap-2"
                onClick={() => handleOpenDialog()}
              >
                <Plus className="h-4 w-4" />
                إضافة نصيحة جديدة
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredTips.map((tip) => {
              const IconComponent = ICON_MAP[tip.icon] || Lightbulb;
              const catColor =
                CATEGORY_COLORS[tip.category] ||
                'bg-muted text-muted-foreground border-border';

              return (
                <motion.div
                  key={tip.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="glass-card premium-border rounded-xl p-5 h-full flex flex-col gap-4 relative group hover-lift">
                    {/* Actions row */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`flex items-center justify-center rounded-lg p-2 ${catColor}`}>
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-xs ${catColor}`}
                        >
                          {tip.category || 'تعلم'}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleTipFavorite(tip.id);
                          }}
                        >
                          {tip.isFavorite ? (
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
                            handleOpenDialog(tip);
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
                            setDeleteTarget(tip);
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>

                    {/* Card body - clickable */}
                    <div
                      className="flex-1 cursor-pointer"
                      onClick={() => navigateTo('tip-detail', tip.id)}
                    >
                      <h3 className="font-semibold text-sm flex items-center gap-2 mb-2">
                        {tip.title}
                        {tip.isFavorite && (
                          <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                        )}
                      </h3>
                      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3">
                        {tip.content}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
            <AlertDialogTitle>حذف النصيحة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف النصيحة &quot;{deleteTarget?.title}&quot؛؟ لا يمكن التراجع عن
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
