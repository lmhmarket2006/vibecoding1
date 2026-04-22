'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Star,
  StarOff,
  Wrench,
  ExternalLink,
  Pencil,
  Trash2,
  X,
  Tag,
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

export function ToolsPage() {
  const { tools, addTool, updateTool, deleteTool, toggleToolFavorite, navigateTo } =
    useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<Tool | null>(null);
  const [form, setForm] = useState<ToolFormData>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Tool | null>(null);
  const [customCategory, setCustomCategory] = useState(false);

  // Get unique categories from tools
  const categories = useMemo(() => {
    const cats = new Set<string>();
    tools.forEach((t) => cats.add(t.category));
    DEFAULT_CATEGORIES.forEach((c) => cats.add(c));
    return ['الكل', ...Array.from(cats).filter(Boolean)];
  }, [tools]);

  // Filtered tools
  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch =
        !searchQuery ||
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesCategory =
        activeCategory === 'الكل' || tool.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [tools, searchQuery, activeCategory]);

  // Form handlers
  const handleOpenDialog = (tool?: Tool) => {
    if (tool) {
      setEditingTool(tool);
      const allCats = [...DEFAULT_CATEGORIES];
      const isCustom = !allCats.includes(tool.category);
      setCustomCategory(isCustom);
      setForm({
        name: tool.name,
        url: tool.url,
        category: tool.category,
        description: tool.description,
        tags: tool.tags.join('، '),
      });
    } else {
      setEditingTool(null);
      setCustomCategory(false);
      setForm(emptyForm);
    }
    setDialogOpen(true);
  };

  const handleSubmit = () => {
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

    if (editingTool) {
      updateTool(editingTool.id, {
        name: form.name.trim(),
        url: form.url.trim(),
        category: form.category.trim() || 'أخرى',
        description: form.description.trim(),
        tags: tagsArray,
      });
      toast.success('تم تحديث الأداة بنجاح');
    } else {
      addTool({
        name: form.name.trim(),
        url: form.url.trim(),
        category: form.category.trim() || 'أخرى',
        description: form.description.trim(),
        tags: tagsArray,
        isFavorite: false,
      });
      toast.success('تمت إضافة الأداة بنجاح');
    }
    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deleteTool(deleteTarget.id);
      toast.success('تم حذف الأداة بنجاح');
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
              <Wrench className="h-5 w-5 text-primary" />
            </div>
            الأدوات
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            إدارة ومتابعة أدوات التطوير المفضلة لديك
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus className="h-4 w-4" />
                إضافة أداة جديدة
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingTool ? 'تعديل الأداة' : 'إضافة أداة جديدة'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label htmlFor="tool-name">اسم الأداة</Label>
                <Input
                  id="tool-name"
                  placeholder="مثال: GitHub Copilot"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tool-url">الرابط</Label>
                <Input
                  id="tool-url"
                  placeholder="https://example.com"
                  value={form.url}
                  onChange={(e) =>
                    setForm({ ...form, url: e.target.value })
                  }
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tool-category">التصنيف</Label>
                {customCategory ? (
                  <div className="flex gap-2">
                    <Input
                      id="tool-category"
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
                <Label htmlFor="tool-desc">الوصف</Label>
                <Textarea
                  id="tool-desc"
                  placeholder="وصف مختصر للأداة..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tool-tags">
                  <span className="flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" />
                    الوسوم (مفصولة بفواصل)
                  </span>
                </Label>
                <Input
                  id="tool-tags"
                  placeholder="مثال: AI، تطوير، أتمتة"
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
                  {editingTool ? 'تحديث' : 'إضافة'}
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
            placeholder="البحث في الأدوات..."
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

      {/* Tools Grid */}
      <AnimatePresence mode="popLayout">
        {filteredTools.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="rounded-2xl bg-muted/30 p-4 mb-4">
              <Wrench className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <p className="text-lg text-muted-foreground font-medium">
              {tools.length === 0
                ? 'لا توجد أدوات بعد'
                : 'لا توجد نتائج مطابقة'}
            </p>
            {tools.length === 0 && (
              <p className="text-sm text-muted-foreground/60 mt-1">
                أضف أول أداة لتبدأ
              </p>
            )}
            {tools.length === 0 && (
              <Button
                variant="outline"
                className="mt-4 gap-2"
                onClick={() => handleOpenDialog()}
              >
                <Plus className="h-4 w-4" />
                إضافة أداة جديدة
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <motion.div
                key={tool.id}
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
                      {tool.category || 'أخرى'}
                    </Badge>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleToolFavorite(tool.id);
                        }}
                      >
                        {tool.isFavorite ? (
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
                          handleOpenDialog(tool);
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
                          setDeleteTarget(tool);
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>

                  {/* Card body - clickable */}
                  <div
                    className="flex-1 cursor-pointer"
                    onClick={() => navigateTo('tool-detail', tool.id)}
                  >
                    <h3 className="font-semibold text-sm flex items-center gap-2 mb-2">
                      {tool.name}
                      {tool.isFavorite && (
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                      )}
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                      {tool.description || 'لا يوجد وصف'}
                    </p>
                  </div>

                  {/* Tags */}
                  {tool.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {tool.tags.map((tag) => (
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
            <AlertDialogTitle>حذف الأداة</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف الأداة &quot;{deleteTarget?.name}&quot؛؟ لا يمكن التراجع عن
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
