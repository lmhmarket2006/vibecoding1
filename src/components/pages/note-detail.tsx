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
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    saveTimerRef.current = setTimeout(() => {
      if (content !== note.content) {
        updateNote(note.id, { content });
      }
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-muted-foreground">لم يتم العثور على الملاحظة</p>
          <Button
            variant="outline"
            className="mt-4"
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
      className="flex flex-col h-full"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={() => navigateTo('notes')}
          >
            <ArrowRight className="h-4 w-4" />
          </Button>

          {/* Title */}
          {isEditingTitle ? (
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Input
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onKeyDown={handleTitleKeyDown}
                onBlur={handleTitleSave}
                autoFocus
                className="text-lg font-bold h-9"
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={handleTitleSave}
              >
                <Save className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                onClick={() => setIsEditingTitle(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <button
              onClick={handleStartEditTitle}
              className="flex items-center gap-2 min-w-0 group"
            >
              <h1 className="text-xl font-bold truncate">
                {title || 'بدون عنوان'}
              </h1>
              <Pencil className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleToggleFavorite}
          >
            <Star
              className={`h-4 w-4 ${
                note.isFavorite
                  ? 'fill-yellow-500 text-yellow-500'
                  : 'text-muted-foreground'
              }`}
            />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1"
            onClick={() => {
              setTempTags(note.tags.join(', '));
              setTagsDialogOpen(true);
            }}
          >
            <Tag className="h-3.5 w-3.5" />
            <span className="text-xs">الوسوم</span>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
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
          <Badge variant="secondary" className="text-xs">
            <FolderOpen className="h-3 w-3 ml-1" />
            {note.category}
          </Badge>
        )}
        {note.tags.map((tag) => (
          <span key={tag} className="tag-badge">
            <Tag className="h-2.5 w-2.5" />
            {tag}
          </span>
        ))}
        <span className="text-xs text-muted-foreground flex items-center gap-1 mr-auto">
          <Clock className="h-3 w-3" />
          {formatDate(note.updatedAt)}
        </span>
      </div>

      {/* Editor - takes most of the page height */}
      <div className="flex-1 min-h-0">
        <TiptapEditor
          content={content}
          onChange={setContent}
          placeholder="ابدأ الكتابة هنا..."
        />
      </div>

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
              <div className="flex flex-wrap gap-1">
                {tempTags
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean)
                  .map((tag) => (
                    <span key={tag} className="tag-badge">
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
