'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Heading from '@tiptap/extension-heading';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight';
import { createLowlight, all } from 'lowlight';

const lowlight = createLowlight(all);
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Code,
  Quote,
  Undo2,
  Redo2,
  SeparatorHorizontal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { Editor } from '@tiptap/react';

interface ToolbarButtonProps {
  onClick: () => void;
  isActive?: boolean;
  children: React.ReactNode;
  title: string;
}

function ToolbarButton({ onClick, isActive = false, children, title }: ToolbarButtonProps) {
  return (
    <motion.div whileTap={{ scale: 0.92 }}>
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          'h-8 w-8 shrink-0 hover:bg-accent/60 active:scale-95 transition-colors',
          isActive && 'bg-primary/15 text-primary hover:bg-primary/20'
        )}
        onClick={onClick}
        title={title}
        type="button"
      >
        {children}
      </Button>
    </motion.div>
  );
}

function EditorToolbar({ editor }: { editor: Editor }) {
  return (
    <div className="glass flex items-center gap-0.5 px-2 py-1.5 flex-wrap shrink-0 rounded-t-xl border-b border-border/30">
      {/* Formatting group */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        isActive={editor.isActive('bold')}
        title="غامق (Ctrl+B)"
      >
        <Bold className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        isActive={editor.isActive('italic')}
        title="مائل (Ctrl+I)"
      >
        <Italic className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleStrike().run()}
        isActive={editor.isActive('strike')}
        title="يتوسطه خط"
      >
        <Strikethrough className="h-4 w-4" />
      </ToolbarButton>

      <Separator orientation="vertical" className="h-5 mx-1 opacity-50" />

      {/* Headings group */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        isActive={editor.isActive('heading', { level: 1 })}
        title="عنوان 1"
      >
        <Heading1 className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        isActive={editor.isActive('heading', { level: 2 })}
        title="عنوان 2"
      >
        <Heading2 className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        isActive={editor.isActive('heading', { level: 3 })}
        title="عنوان 3"
      >
        <Heading3 className="h-4 w-4" />
      </ToolbarButton>

      <Separator orientation="vertical" className="h-5 mx-1 opacity-50" />

      {/* Lists group */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        isActive={editor.isActive('bulletList')}
        title="قائمة نقطية"
      >
        <List className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        isActive={editor.isActive('orderedList')}
        title="قائمة مرقمة"
      >
        <ListOrdered className="h-4 w-4" />
      </ToolbarButton>

      <Separator orientation="vertical" className="h-5 mx-1 opacity-50" />

      {/* Block elements group */}
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        isActive={editor.isActive('codeBlock')}
        title="كتلة كود"
      >
        <Code className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        isActive={editor.isActive('blockquote')}
        title="اقتباس"
      >
        <Quote className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        title="خط فاصل"
      >
        <SeparatorHorizontal className="h-4 w-4" />
      </ToolbarButton>

      <Separator orientation="vertical" className="h-5 mx-1 opacity-50" />

      {/* Undo/Redo group */}
      <ToolbarButton
        onClick={() => editor.chain().focus().undo().run()}
        isActive={false}
        title="تراجع (Ctrl+Z)"
      >
        <Undo2 className="h-4 w-4" />
      </ToolbarButton>

      <ToolbarButton
        onClick={() => editor.chain().focus().redo().run()}
        isActive={false}
        title="إعادة (Ctrl+Shift+Z)"
      >
        <Redo2 className="h-4 w-4" />
      </ToolbarButton>
    </div>
  );
}

interface TiptapEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
}

export function TiptapEditor({ content, onChange, placeholder }: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        codeBlock: false,
      }),
      Heading.configure({
        levels: [1, 2, 3],
      }),
      Image,
      Placeholder.configure({
        placeholder: placeholder || 'ابدأ الكتابة هنا...',
      }),
      CodeBlockLowlight.configure({ lowlight }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm dark:prose-invert max-w-none focus:outline-none',
        dir: 'rtl',
      },
    },
  });

  // Sync content from props
  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content, false);
    }
  }, [content, editor]);

  if (!editor) {
    return (
      <div className="glass-card rounded-xl overflow-hidden">
        <div className="h-11 skeleton-shimmer rounded-t-xl" />
        <div className="p-5 space-y-3">
          <div className="h-4 skeleton-shimmer rounded w-3/4" />
          <div className="h-4 skeleton-shimmer rounded w-1/2" />
          <div className="h-4 skeleton-shimmer rounded w-2/3" />
          <div className="h-4 skeleton-shimmer rounded w-5/6" />
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl overflow-hidden flex flex-col">
      <EditorToolbar editor={editor} />
      {/* Editor content */}
      <div className="tiptap-editor premium-border rounded-b-xl flex-1 overflow-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
