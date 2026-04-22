'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAppStore } from '@/store/app-store';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  ArrowRight,
  Star,
  Trash2,
  Clock,
  Tag,
  FolderOpen,
  Pencil,
  Save,
  X,
  FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { TiptapEditor } from '@/components/tiptap-editor';

function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateStr));
}

export function NoteDetailPage() {
  const {
    selectedItemId,
    notes,
    navigateTo,
    updateNote,
    deleteNote,
    toggleNoteFavorite,
  } = useAppStore();

  const note = notes.find((n) => n.id === selectedItemId);

  const [prevNoteId, setPrevNoteId] = useState(selectedItemId);
  const [content, setContent] = useState(note?.content || '');
  const [title, setTitle] = useState(note?.title || '');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState('');
  const [tagsDialogOpen, setTagsDialogOpen] = useState(false);
  const [tempTags, setTempTags] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSavingRef = useRef(false);

  // Reset local state when selected note changes (during render, not in effect)
  if (selectedItemId !== prevNoteId) {
    setPrevNoteId(selectedItemId);
    setContent(note?.content || '');
    setTitle(note?.title || '');
  }

  // Auto-save content with debounce
  useEffect(() => {
    if (!note || !content) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    isSavingRef.current = true;
    saveTimerRef.current = setTimeout(() => {
      if (content !== note.content) {
        updateNote(note.id, { content });
      }
      isSavingRef.current = false;
      setIsSaving(false);
    }, 500);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [content, note?.id, note?.content, updateNote]);

  const handleTitleSave = useCallback(() => {
    if (!note) return;
    if (tempTitle.trim() && tempTitle.trim() !== note.title) {
      updateNote(note.id, { title: tempTitle.trim() });
      setTitle(tempTitle.trim());
      toast.success('تم تحديث العنوان');
    }
    setIsEditingTitle(false);
  }, [note, tempTitle, updateNote]);

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSave();
    }
    if (e.key === 'Escape') {
      setIsEditingTitle(false);
    }
  };

  const handleStartEditTitle = () => {
    setTempTitle(title);
    setIsEditingTitle(true);
  };

  const handleSaveTags = () => {
    if (!note) return;
    const tags = tempTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    updateNote(note.id, { tags });
    toast.success('تم تحديث الوسوم');
    setTagsDialogOpen(false);
  };

  const handleDelete = () => {
    if (!note) return;
    deleteNote(note.id);
    toast.success('تم حذف الملاحظة');
    navigateTo('notes');
  };

  const handleToggleFavorite = () => {
    if (!note) return;
    toggleNoteFavorite(note.id);
  };

  if (!note) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-center rounded-xl p-3 bg-muted/50 mb-4">
            <FileText className="h-8 w-8 text-muted-foreground/40" />
          </div>
          <p className="text-muted-foreground">لم يتم العثور على الملاحظة</p>
          <Button
            variant="outline"
            className="mt-4 gap-2 hover-lift"
            onClick={() => navigateTo('notes')}
          >
            <ArrowRight className="h-4 w-4" />
            العودة للملاحظات
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-full"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <motion.div whileTap={{ scale: 0.97 }}>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => navigateTo('notes')}
            >
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>

          {/* Title */}
          {isEditingTitle ? (
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Input
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onKeyDown={handleTitleKeyDown}
                onBlur={handleTitleSave}
                autoFocus
                className="text-lg font-bold h-9 border-primary/30 focus:border-primary"
              />
              <motion.div whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0"
                  onClick={handleTitleSave}
                >
                  <Save className="h-4 w-4 text-primary" />
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0"
                  onClick={() => setIsEditingTitle(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          ) : (
            <button
              onClick={handleStartEditTitle}
              className="flex items-center gap-2 min-w-0 group"
            >
              <h1 className="text-xl font-bold truncate">
                {title || 'بدون عنوان'}
              </h1>
              <Pencil className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <motion.div whileTap={{ scale: 0.85 }}>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={handleToggleFavorite}
            >
              <Star
                className={`h-4.5 w-4.5 transition-colors ${
                  note.isFavorite
                    ? 'fill-yellow-500 text-yellow-500'
                    : 'text-muted-foreground'
                }`}
              />
            </Button>
          </motion.div>
          <motion.div whileTap={{ scale: 0.9 }}>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => {
                setTempTags(note.tags.join(', '));
                setTagsDialogOpen(true);
              }}
            >
              <Tag className="h-3.5 w-3.5" />
              <span className="text-xs">الوسوم</span>
            </Button>
          </motion.div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <motion.div whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </motion.div>
            </AlertDialogTrigger>
            <AlertDialogContent>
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
                  onClick={handleDelete}
                  className="bg-destructive text-white hover:bg-destructive/90"
                >
                  حذف
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-2 mb-4 shrink-0">
        {note.category && (
          <Badge variant="secondary" className="text-xs gap-1 bg-primary/10 border-primary/20 text-primary hover:bg-primary/15">
            <FolderOpen className="h-3 w-3 ml-1" />
            {note.category}
          </Badge>
        )}
        {note.tags.map((tag) => (
          <span
            key={tag}
            className="tag-badge hover:bg-primary/10 transition-colors cursor-default"
          >
            <Tag className="h-2.5 w-2.5" />
            {tag}
          </span>
        ))}
        <div className="flex items-center gap-2 mr-auto">
          <span className="text-xs text-muted-foreground/50 flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatDate(note.updatedAt)}
          </span>
          {isSaving && (
            <span className="text-xs text-muted-foreground/50 animate-pulse">جاري الحفظ...</span>
          )}
        </div>
      </div>

      {/* Editor - takes most of the page height */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="flex-1 min-h-0"
      >
        <TiptapEditor
          content={content}
          onChange={(val) => { setContent(val); setIsSaving(true); }}
          placeholder="ابدأ الكتابة هنا..."
        />
      </motion.div>

      {/* Edit Tags Dialog */}
      <Dialog open={tagsDialogOpen} onOpenChange={setTagsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>تعديل الوسوم</DialogTitle>
            <DialogDescription>
              أضف أو أزل الوسوم من الملاحظة
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="edit-tags">الوسوم (مفصولة بفواصل)</Label>
              <Input
                id="edit-tags"
                placeholder="مثال: React, TypeScript, ملاحظات"
                value={tempTags}
                onChange={(e) => setTempTags(e.target.value)}
                autoFocus
              />
            </div>
            {tempTags && (
              <div className="flex flex-wrap gap-1.5">
                {tempTags
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean)
                  .map((tag) => (
                    <span key={tag} className="tag-badge hover:bg-primary/10 transition-colors cursor-default">
                      {tag}
                    </span>
                  ))}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setTagsDialogOpen(false)}
            >
              إلغاء
            </Button>
            <Button onClick={handleSaveTags}>حفظ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
