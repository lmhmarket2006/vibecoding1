'use client';

import { useState, useMemo } from 'react';
import { useAppStore } from '@/store/app-store';
import type { Note } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  Plus,
  Search,
  Star,
  Trash2,
  FileText,
  Clock,
  Tag,
  FolderOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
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
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return 'الآن';
  if (minutes < 60) return `منذ ${minutes} دقيقة`;
  if (hours < 24) return `منذ ${hours} ساعة`;
  if (days < 7) return `منذ ${days} يوم`;
  if (days < 30) return `منذ ${Math.floor(days / 7)} أسبوع`;
  return `منذ ${Math.floor(days / 30)} شهر`;
}

export function NotesPage() {
  const { notes, addNote, deleteNote, toggleNoteFavorite, navigateTo } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newTags, setNewTags] = useState('');

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(notes.map((n) => n.category).filter(Boolean));
    return ['all', ...Array.from(cats)];
  }, [notes]);

  // Filter notes
  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        const matchesSearch = note.title
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        const matchesCategory =
          categoryFilter === 'all' || note.category === categoryFilter;
        return matchesSearch && matchesCategory;
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
  }, [notes, searchQuery, categoryFilter]);

  const handleCreateNote = () => {
    if (!newTitle.trim()) {
      toast.error('يرجى إدخال عنوان الملاحظة');
      return;
    }
    const tags = newTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const id = Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
    addNote({
      title: newTitle.trim(),
      content: '',
      category: newCategory.trim(),
      tags,
      isFavorite: false,
    });
    toast.success('تم إنشاء الملاحظة بنجاح');
    setCreateDialogOpen(false);
    setNewTitle('');
    setNewCategory('');
    setNewTags('');
    // Navigate to the new note - find it by title since id is generated in store
    const createdNote = notes.length > 0
      ? null // We'll navigate after state updates
      : null;
    // Use setTimeout to let the state update
    setTimeout(() => {
      const latestNotes = useAppStore.getState().notes;
      const found = latestNotes.find((n) => n.title === newTitle.trim());
      if (found) {
        navigateTo('note-detail', found.id);
      }
    }, 100);
  };

  const handleDeleteNote = (note: Note) => {
    deleteNote(note.id);
    toast.success('تم حذف الملاحظة');
  };

  const handleToggleFavorite = (note: Note) => {
    toggleNoteFavorite(note.id);
    toast.success(note.isFavorite ? 'تم إزالة من المفضلة' : 'تم إضافة إلى المفضلة');
  };

  const handleCardClick = (note: Note) => {
    navigateTo('note-detail', note.id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <div className="flex items-center justify-center rounded-xl p-2 bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            الملاحظات
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {notes.length} ملاحظة
          </p>
        </div>
        <motion.div whileTap={{ scale: 0.97 }}>
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="h-4 w-4" />
            <span>ملاحظة جديدة</span>
          </Button>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="البحث في الملاحظات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 glass-card"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <Badge
              key={cat}
              variant={categoryFilter === cat ? 'default' : 'outline'}
              className="cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
              onClick={() => setCategoryFilter(cat)}
            >
              {cat === 'all' ? 'الكل' : cat}
            </Badge>
          ))}
        </div>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="rounded-2xl bg-muted/30 p-4 mb-4">
            <FileText className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <h3 className="text-lg font-medium mb-1 text-muted-foreground">لا توجد ملاحظات بعد</h3>
          <p className="text-muted-foreground/60 text-sm mt-1">
            أضف أول ملاحظة لتبدأ
          </p>
          <Button onClick={() => setCreateDialogOpen(true)} variant="outline" className="mt-4">
            <Plus className="h-4 w-4" />
            <span>ملاحظة جديدة</span>
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredNotes.map((note, index) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
              >
                <div
                  className="glass-card premium-border rounded-xl p-4 cursor-pointer h-full flex flex-col hover-lift"
                  onClick={() => handleCardClick(note)}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">
                        {note.title || 'بدون عنوان'}
                      </h3>
                      {note.category && (
                        <Badge variant="secondary" className="mt-1 text-xs">
                          <FolderOpen className="h-3 w-3 ml-1" />
                          {note.category}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFavorite(note);
                        }}
                      >
                        <Star
                          className={`h-4 w-4 ${
                            note.isFavorite
                              ? 'fill-yellow-500 text-yellow-500'
                              : 'text-muted-foreground'
                          }`}
                        />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                          <AlertDialogHeader>
                            <AlertDialogTitle>حذف الملاحظة</AlertDialogTitle>
                            <AlertDialogDescription>
                              هل أنت متأكد من حذف &quot;{note.title}&quot؛؟ لا يمكن التراجع عن هذا
                              الإجراء.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>إلغاء</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteNote(note)}
                              className="bg-destructive text-white hover:bg-destructive/90"
                            >
                              حذف
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>

                  {/* Content Preview */}
                  <p className="text-xs text-muted-foreground line-clamp-3 mb-3 flex-1">
                    {note.content
                      ? stripHtml(note.content).slice(0, 100)
                      : 'لا يوجد محتوى...'}
                  </p>

                  {/* Tags */}
                  {note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {note.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="tag-badge">
                          <Tag className="h-2.5 w-2.5" />
                          {tag}
                        </span>
                      ))}
                      {note.tags.length > 4 && (
                        <span className="tag-badge">+{note.tags.length - 4}</span>
                      )}
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground pt-2 border-t border-border/30">
                    <Clock className="h-3 w-3" />
                    <span>{timeAgo(note.updatedAt)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Create Note Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>ملاحظة جديدة</DialogTitle>
            <DialogDescription>
              أضف ملاحظة جديدة إلى مجموعتك
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="note-title">العنوان *</Label>
              <Input
                id="note-title"
                placeholder="عنوان الملاحظة"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note-category">التصنيف</Label>
              <Input
                id="note-category"
                placeholder="مثال: تطوير، تصميم، شخصي..."
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="note-tags">الوسوم (مفصولة بفواصل)</Label>
              <Input
                id="note-tags"
                placeholder="مثال: React, TypeScript, ملاحظات"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCreateDialogOpen(false)}
            >
              إلغاء
            </Button>
            <Button onClick={handleCreateNote}>إنشاء</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
