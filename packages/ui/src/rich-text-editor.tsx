"use client";

import { Toolbar } from "@base-ui/react/toolbar";
import { Editor, type JSONContent } from "@tiptap/core";
import { EditorState } from "@tiptap/pm/state";
import { StarterKit } from "@tiptap/starter-kit";
import { cn } from "cn";
import {
  BoldIcon,
  Heading2Icon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  RedoIcon,
  UndoIcon,
} from "lucide-react";
import { useEffect, useEffectEvent, useMemo, useRef, useState } from "react";

import { Button } from "./button.js";
import { useFormReset } from "./use-input-reset.js";

export type RichTextValue = JSONContent;

interface RichTextEditorProps {
  label: string;
  name?: string;
  value?: RichTextValue;
  defaultValue?: RichTextValue;
  onChange?: (value: RichTextValue) => void;
  readOnly?: boolean;
  className?: string;
}

const actions = [
  {
    label: "Bold",
    icon: BoldIcon,
    mark: "bold",
    run: (editor: Editor) => editor.chain().focus().toggleBold().run(),
  },
  {
    label: "Italic",
    icon: ItalicIcon,
    mark: "italic",
    run: (editor: Editor) => editor.chain().focus().toggleItalic().run(),
  },
  {
    label: "Heading",
    icon: Heading2Icon,
    mark: "heading",
    run: (editor: Editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(),
  },
  {
    label: "Bullet list",
    icon: ListIcon,
    mark: "bulletList",
    run: (editor: Editor) => editor.chain().focus().toggleBulletList().run(),
  },
  {
    label: "Numbered list",
    icon: ListOrderedIcon,
    mark: "orderedList",
    run: (editor: Editor) => editor.chain().focus().toggleOrderedList().run(),
  },
  { label: "Undo", icon: UndoIcon, run: (editor: Editor) => editor.chain().focus().undo().run() },
  { label: "Redo", icon: RedoIcon, run: (editor: Editor) => editor.chain().focus().redo().run() },
];

const activeMarks = (editor: Editor) =>
  actions.flatMap(({ mark }) => (mark && editor.isActive(mark) ? [mark] : []));

/** Stores a structured document. Does not render arbitrary application HTML. */
export const RichTextEditor = ({
  label,
  name,
  value,
  defaultValue,
  onChange,
  readOnly = false,
  className,
}: RichTextEditorProps) => {
  const container = useRef<HTMLDivElement>(null);
  const instance = useRef<Editor | null>(null);
  const lastEdit = useRef<{ json: RichTextValue; doc: EditorState["doc"] } | null>(null);
  const [draft, setDraft] = useState(value ?? defaultValue);
  const [active, setActive] = useState<string[]>([]);
  const formValue = useMemo(
    () => (name ? JSON.stringify(value ?? draft) : undefined),
    [name, value, draft],
  );
  const handleUpdate = useEffectEvent((editor: Editor) => {
    if (!name && !onChange) return;
    const doc = editor.getJSON();
    if (name && !value) setDraft(doc);
    if (onChange) {
      lastEdit.current = { json: doc, doc: editor.state.doc };
      onChange(doc);
    }
  });
  const initial = useRef(value ?? defaultValue);
  const replaceDocument = useEffectEvent(
    (editor: Editor, content?: RichTextValue, reset = false) => {
      // A controlled parent often returns the exact JSON we just emitted.
      const edit = lastEdit.current;
      if (!reset && edit && content === edit.json && edit.doc === editor.state.doc) return;
      lastEdit.current = null;
      // Start a fresh history so Undo never restores an earlier record or a discarded draft.
      const doc = content ? editor.schema.nodeFromJSON(content) : undefined;
      if (!reset && doc && editor.state.doc.eq(doc)) return;
      editor.view.updateState(
        EditorState.create({ schema: editor.schema, doc, plugins: editor.state.plugins }),
      );
      setActive(activeMarks(editor));
    },
  );
  useFormReset(container, () => {
    const editor = instance.current;
    if (value !== undefined || !editor) return;
    replaceDocument(editor, defaultValue, true);
    if (name) setDraft(editor.getJSON());
  });
  useEffect(() => {
    if (!container.current) return;
    const editor = new Editor({
      element: container.current,
      extensions: [
        StarterKit.configure({
          link: false,
          heading: { levels: [2] },
          codeBlock: false,
          horizontalRule: false,
          blockquote: false,
        }),
      ],
      content: initial.current,
      // biome-ignore lint/style/useNamingConvention: Tiptap option name.
      injectCSS: false,
      editorProps: {
        attributes: {
          role: "textbox",
          "aria-multiline": "true",
          class:
            "min-h-36 p-3 outline-none whitespace-pre-wrap wrap-anywhere [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-5 [&_h2]:text-lg [&_h2]:font-semibold",
        },
      },
      onUpdate: ({ editor }) => handleUpdate(editor),
      onTransaction: ({ editor }) => {
        const next = activeMarks(editor);
        setActive((prev) =>
          prev.length === next.length && prev.every((mark, i) => mark === next[i]) ? prev : next,
        );
      },
    });
    instance.current = editor;
    setDraft(editor.getJSON());
    return () => {
      instance.current = null;
      editor.destroy();
    };
  }, []);
  useEffect(() => {
    const editor = instance.current;
    if (!editor) return;
    editor.setEditable(!readOnly, false);
    editor.view.dom.setAttribute("aria-label", label);
    editor.view.dom.setAttribute("aria-readonly", String(readOnly));
  }, [label, readOnly]);
  useEffect(() => {
    const editor = instance.current;
    if (value && editor) replaceDocument(editor, value);
  }, [value]);
  return (
    <div
      data-slot="rich-text-editor"
      className={cn(
        "overflow-hidden rounded-lg border text-sm focus-within:ring-2 focus-within:ring-ring/50",
        className,
      )}
    >
      {name && <input type="hidden" name={name} value={formValue ?? ""} />}
      {!readOnly && (
        <Toolbar.Root
          aria-label={`${label} formatting`}
          className="flex flex-wrap gap-1 border-b bg-muted/40 p-1"
        >
          {actions.map(({ label, mark, icon: Icon, run }) => (
            <Toolbar.Button
              key={label}
              aria-label={label}
              title={label}
              render={
                <Button
                  type="button"
                  variant={mark && active.includes(mark) ? "secondary" : "ghost"}
                  size="icon-sm"
                />
              }
              aria-pressed={mark ? active.includes(mark) : undefined}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (instance.current) run(instance.current);
              }}
            >
              <Icon />
            </Toolbar.Button>
          ))}
        </Toolbar.Root>
      )}
      <div ref={container} />
    </div>
  );
};
