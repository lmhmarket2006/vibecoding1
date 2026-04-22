'use client';

import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Star,
  StarOff,
  FolderOpen,
  Pencil,
  Trash2,
  Download,
  Upload,
  File,
  FileText,
  Image,
  Archive,
  Tag,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAppStore } from '@/store/app-store';
import type { ProjectFile } from '@/types';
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

const FILE_TYPE_TABS = [
  'الكل',
  'صور',
  'مستندات',
  'أكواد',
  'أرشيفات',
  'أخرى',
];

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 بايت';
  if (bytes < 1024) return `${bytes} بايت`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} ك.ب`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} م.ب`;
}

function getFileCategory(type: string): string {
  if (type.startsWith('image/')) return 'صور';
  if (
    type.includes('pdf') ||
    type.includes('document') ||
    type.includes('text') ||
    type.includes('sheet') ||
    type.includes('presentation')
  )
    return 'مستندات';
  if (
    type.includes('javascript') ||
    type.includes('typescript') ||
    type.includes('json') ||
    type.includes('xml') ||
    type.includes('html') ||
    type.includes('css')
  )
    return 'أكواد';
  if (
    type.includes('zip') ||
    type.includes('rar') ||
    type.includes('tar') ||
    type.includes('gzip') ||
    type.includes('7z')
  )
    return 'أرشيفات';
  return 'أخرى';
}

function getFileIcon(type: string) {
  if (type.startsWith('image/')) return Image;
  if (
    type.includes('pdf') ||
    type.includes('document') ||
    type.includes('text') ||
    type.includes('sheet') ||
    type.includes('presentation')
  )
    return FileText;
  if (
    type.includes('zip') ||
    type.includes('rar') ||
    type.includes('tar') ||
    type.includes('gzip') ||
    type.includes('7z')
  )
    return Archive;
  return File;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('فشل في قراءة الملف'));
    reader.readAsDataURL(file);
  });
}

interface FileFormData {
  description: string;
  tags: string;
}

const emptyForm: FileFormData = {
  description: '',
  tags: '',
};

export function FilesPage() {
  const {
    files,
    addFile,
    updateFile,
    deleteFile,
    toggleFileFavorite,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState('الكل');
  const [deleteTarget, setDeleteTarget] = useState<ProjectFile | null>(null);
  const [editTarget, setEditTarget] = useState<ProjectFile | null>(null);
  const [form, setForm] = useState<FileFormData>(emptyForm);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Filtered files
  const filteredFiles = useMemo(() => {
    return files.filter((file) => {
      const matchesSearch =
        !searchQuery ||
        file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        file.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const fileCategory = getFileCategory(file.type);
      const matchesType = activeType === 'الكل' || fileCategory === activeType;
      return matchesSearch && matchesType;
    });
  }, [files, searchQuery, activeType]);

  const handleFileUpload = async (fileList: FileList) => {
    const filesToProcess = Array.from(fileList);
    for (const file of filesToProcess) {
      try {
        const dataUrl = await readFileAsDataUrl(file);
        addFile({
          name: file.name,
          type: file.type || 'application/octet-stream',
          size: file.size,
          dataUrl,
          description: '',
          tags: [],
          isFavorite: false,
        });
      } catch {
        toast.error(`فشل في رفع الملف: ${file.name}`);
      }
    }
    toast.success(`تم رفع ${filesToProcess.length} ملف بنجاح`);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileUpload(e.target.files);
      e.target.value = '';
    }
  };

  const handleDownload = (file: ProjectFile) => {
    try {
      const link = document.createElement('a');
      link.href = file.dataUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('جاري تحميل الملف...');
    } catch {
      toast.error('فشل في تحميل الملف');
    }
  };

  const handleOpenEdit = (file: ProjectFile) => {
    setEditTarget(file);
    setForm({
      description: file.description,
      tags: file.tags.join('، '),
    });
    setEditDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!editTarget) return;
    const tagsArray = form.tags
      .split(/[,،]/)
      .map((t) => t.trim())
      .filter(Boolean);
    updateFile(editTarget.id, {
      description: form.description.trim(),
      tags: tagsArray,
    });
    toast.success('تم تحديث الملف بنجاح');
    setEditDialogOpen(false);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      deleteFile(deleteTarget.id);
      toast.success('تم حذف الملف بنجاح');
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
              <FolderOpen className="h-5 w-5 text-primary" />
            </div>
            ملفات المشاريع
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            إدارة ورفع ملفات مشاريعك بسهولة
          </p>
        </div>
      </div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.3 }}
        className={`relative rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
          isDragOver
            ? 'border-primary bg-primary/5'
            : 'border-border/50 hover:border-primary/50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileInput}
        />
        <Upload className="h-10 w-10 mx-auto text-muted-foreground/40 mb-3" />
        <p className="text-sm font-medium text-muted-foreground mb-1">
          اسحب الملفات وأفلتها هنا
        </p>
        <p className="text-xs text-muted-foreground/60 mb-4">
          أو انقر لاختيار الملفات — يدعم جميع أنواع الملفات
        </p>
        <motion.div whileTap={{ scale: 0.97 }}>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => fileInputRef.current?.click()}
          >
            <Plus className="h-4 w-4" />
            اختيار ملفات
          </Button>
        </motion.div>
      </motion.div>

      {/* Search & Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="البحث في الملفات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 glass-card"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILE_TYPE_TABS.map((type) => (
            <Badge
              key={type}
              variant={activeType === type ? 'default' : 'outline'}
              className="cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
              onClick={() => setActiveType(type)}
            >
              {type}
            </Badge>
          ))}
        </div>
      </div>

      {/* Files List */}
      <AnimatePresence mode="popLayout">
        {filteredFiles.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="rounded-2xl bg-muted/30 p-4 mb-4">
              <FolderOpen className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <p className="text-lg text-muted-foreground font-medium">
              {files.length === 0
                ? 'لا توجد ملفات بعد'
                : 'لا توجد نتائج مطابقة'}
            </p>
            {files.length === 0 && (
              <p className="text-sm text-muted-foreground/60 mt-1">
                ارفع أول ملف لتبدأ
              </p>
            )}
            {files.length === 0 && (
              <Button
                variant="outline"
                className="mt-4 gap-2"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-4 w-4" />
                رفع ملف
              </Button>
            )}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredFiles.map((file) => {
              const FileIcon = getFileIcon(file.type);
              return (
                <motion.div
                  key={file.id}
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
                        {getFileCategory(file.type)}
                      </Badge>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownload(file);
                          }}
                        >
                          <Download className="h-4 w-4 text-muted-foreground" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFileFavorite(file.id);
                          }}
                        >
                          {file.isFavorite ? (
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
                            handleOpenEdit(file);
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
                            setDeleteTarget(file);
                          }}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>

                    {/* File info */}
                    <div className="flex items-start gap-3 flex-1">
                      <div className="flex items-center justify-center rounded-lg p-2 bg-muted/50 shrink-0">
                        <FileIcon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-sm flex items-center gap-2 mb-1 truncate">
                          {file.name}
                          {file.isFavorite && (
                            <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500 shrink-0" />
                          )}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(file.size)}
                        </p>
                        {file.description && (
                          <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mt-1">
                            {file.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Tags */}
                    {file.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {file.tags.map((tag) => (
                          <span key={tag} className="tag-badge">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>تعديل بيانات الملف</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            {editTarget && (
              <div className="space-y-2">
                <p className="text-sm font-medium truncate">{editTarget.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(editTarget.size)} — {editTarget.type}
                </p>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="file-desc">الوصف</Label>
              <Textarea
                id="file-desc"
                placeholder="وصف مختصر للملف..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="file-tags">
                <span className="flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5" />
                  الوسوم (مفصولة بفواصل)
                </span>
              </Label>
              <Input
                id="file-tags"
                placeholder="مثال: مشروع، تصميم، واجهة"
                value={form.tags}
                onChange={(e) =>
                  setForm({ ...form, tags: e.target.value })
                }
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setEditDialogOpen(false)}
              >
                إلغاء
              </Button>
              <Button onClick={handleUpdate}>تحديث</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>حذف الملف</AlertDialogTitle>
            <AlertDialogDescription>
              هل أنت متأكد من حذف الملف &quot;{deleteTarget?.name}&quot؛؟ لا يمكن التراجع عن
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
