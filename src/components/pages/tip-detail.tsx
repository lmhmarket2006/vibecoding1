'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Pencil,
  Trash2,
  Lightbulb,
  Calendar,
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

const CATEGORY_TABS = ['إنتاجية', 'كتابة كود', 'أداء', 'أمان', 'تعلم'];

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

export function TipDetailPage() {
  const {
    tips,
    selectedItemId,
    updateTip,
    deleteTip,
    toggleTipFavorite,
    navigateTo,
  } = useAppStore();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<TipFormData>(emptyForm);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const tip = useMemo(
    () => tips.find((t) => t.id === selectedItemId),
    [tips, selectedItemId]
  );

  if (!tip) {
    return (
      <div className="page-transition flex flex-col items-center justify-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-center rounded-xl p-3 bg-muted/50 mb-4">
            <Lightbulb className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <p className="text-lg text-muted-foreground">لم يتم العثور على النصيحة</p>
          <Button
            variant="outline"
            className="mt-4 gap-2 hover-lift"
            onClick={() => navigateTo('tips')}
          >
            <ArrowRight className="h-4 w-4" />
            العودة للنصائح
          </Button>
        </motion.div>
      </div>
    );
  }

  const IconComponent = ICON_MAP[tip.icon] || Lightbulb;
  const catColor =
    CATEGORY_COLORS[tip.category] ||
    'bg-muted text-muted-foreground border-border';

  const handleOpenEdit = () => {
    setForm({
      title: tip.title,
      content: tip.content,
      category: tip.category,
      icon: tip.icon,
    });
    setDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!form.title.trim()) {
      toast.error('يرجى إدخال عنوان النصيحة');
      return;
    }
    if (!form.content.trim()) {
      toast.error('يرجى إدخال محتوى النصيحة');
      return;
    }

    updateTip(tip.id, {
      title: form.title.trim(),
      content: form.content.trim(),
      category: form.category.trim() || 'تعلم',
      icon: form.icon || 'Lightbulb',
    });
    toast.success('تم تحديث النصيحة بنجاح');
    setDialogOpen(false);
  };

  const handleDelete = () => {
    deleteTip(tip.id);
    toast.success('تم حذف النصيحة بنجاح');
    setDeleteOpen(false);
    navigateTo('tips');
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
          onClick={() => navigateTo('tips')}
        >
          <ArrowRight className="h-4 w-4" />
          <span className="text-sm">العودة للنصائح</span>
        </Button>
      </motion.div>

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.3 }}
        className="flex items-center gap-3 mb-2"
      >
        <div className={`flex items-center justify-center rounded-xl p-2.5 ${catColor}`}>
          <IconComponent className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold truncate">{tip.title}</h1>
          <p className="text-sm text-muted-foreground">{tip.category || 'تعلم'}</p>
        </div>
        <Badge
          variant="outline"
          className={`shrink-0 ${catColor}`}
        >
          {tip.category || 'تعلم'}
        </Badge>
        <motion.div whileTap={{ scale: 0.85 }} className="shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={() => toggleTipFavorite(tip.id)}
          >
            <Star
              className={`h-5 w-5 transition-colors ${
                tip.isFavorite
                  ? 'fill-yellow-500 text-yellow-500'
                  : 'text-muted-foreground'
              }`}
            />
          </Button>
        </motion.div>
      </motion.div>

      {/* Tip Content */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="glass-card premium-border rounded-xl p-6"
      >
        <p className="text-sm leading-loose text-foreground/90 whitespace-pre-wrap">
          {tip.content}
        </p>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        className="flex flex-col sm:flex-row gap-3"
      >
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
          <span>تاريخ الإنشاء: {formatDate(tip.createdAt)}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3 w-3" />
          <span>آخر تحديث: {formatDate(tip.updatedAt)}</span>
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>تعديل النصيحة</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="edit-tip-title">العنوان</Label>
              <Input
                id="edit-tip-title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tip-category">التصنيف</Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORY_TABS.map((cat) => (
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
              <Label htmlFor="edit-tip-content">المحتوى</Label>
              <Textarea
                id="edit-tip-content"
                value={form.content}
                onChange={(e) =>
                  setForm({ ...form, content: e.target.value })
                }
                rows={6}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tip-icon">الأيقونة</Label>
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
              <Button onClick={handleUpdate}>تحديث</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>حذف النصيحة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف النصيحة &quot;{tip.title}&quot؛؟ لا يمكن التراجع عن هذا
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
