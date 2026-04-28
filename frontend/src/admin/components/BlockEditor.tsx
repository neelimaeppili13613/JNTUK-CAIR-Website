import { useEffect, useRef, useCallback } from "react";
import EditorJS, { type OutputData } from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";
import Checklist from "@editorjs/checklist";
import Quote from "@editorjs/quote";
import Delimiter from "@editorjs/delimiter";
import Code from "@editorjs/code";
import Table from "@editorjs/table";
import InlineCode from "@editorjs/inline-code";
import Marker from "@editorjs/marker";
import Warning from "@editorjs/warning";
import ImageTool from "@editorjs/image";

interface Props {
  data?: OutputData;
  onChange?: (data: OutputData) => void;
  holder?: string;
}

export default function BlockEditor({
  data,
  onChange,
  holder = "editorjs",
}: Props) {
  const editorRef = useRef<EditorJS | null>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const isReady = useRef(false);

  const initEditor = useCallback(() => {
    if (editorRef.current || !holderRef.current) return;

    const editor = new EditorJS({
      holder: holderRef.current,

      tools: {
        header: {
          class: Header as any,
          inlineToolbar: ["link", "bold", "italic"],
          config: {
            placeholder: "Enter a heading",
            levels: [2, 3, 4, 5],
            defaultLevel: 2,
          },
          shortcut: "CMD+SHIFT+H",
        },

        list: {
          class: List as any,
          inlineToolbar: true,
          shortcut: "CMD+SHIFT+L",
        },

        checklist: {
          class: Checklist as any,
          inlineToolbar: true,
        },

        quote: {
          class: Quote as any,
          inlineToolbar: true,
          config: {
            quotePlaceholder: "Enter a quote",
            captionPlaceholder: "Quote author",
          },
          shortcut: "CMD+SHIFT+O",
        },

        delimiter: {
          class: Delimiter as any,
        },

        code: {
          class: Code as any,
          shortcut: "CMD+SHIFT+C",
        },

        table: {
          class: Table as any,
          inlineToolbar: true,
        },

        inlineCode: {
          class: InlineCode as any,
          shortcut: "CMD+SHIFT+M",
        },

        marker: {
          class: Marker as any,
          shortcut: "CMD+SHIFT+H",
        },

        warning: {
          class: Warning as any,
          inlineToolbar: true,
          config: {
            titlePlaceholder: "Title",
            messagePlaceholder: "Message",
          },
        },

        // ✅ =========================
        // ⭐ IMAGE TOOL (PROFESSIONAL)
        // =========================
        image: {
          class: ImageTool as any,
          config: {
            endpoints: {
              byFile: "https://jntuk-cair-website.onrender.com/api/images/editor-upload",
            },

            additionalRequestHeaders: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },

            // ⭐ UX IMPROVEMENTS
            captionPlaceholder: "Add image caption...",
            buttonContent: "Select Image",

            // ⭐ PROFESSIONAL CONTROLS
            features: {
              border: true,
              background: true,
              stretch: true,
            },
          },
        },
      },

      data: data || { blocks: [] },

      placeholder: "Start writing your page content...",

      onChange: async () => {
        if (!isReady.current || !editorRef.current) return;
        try {
          const output = await editorRef.current.save();
          onChange?.(output);
        } catch (err) {
          console.error("Editor.js save error:", err);
        }
      },

      onReady: () => {
        isReady.current = true;
      },
    });

    editorRef.current = editor;
  }, []);

  useEffect(() => {
    initEditor();

    return () => {
      if (editorRef.current && isReady.current) {
        try {
          editorRef.current.destroy();
        } catch {}
        editorRef.current = null;
        isReady.current = false;
      }
    };
  }, [initEditor]);

  return (
    <div
      ref={holderRef}
      id={holder}
      className="min-h-[300px] border rounded-lg bg-white px-4 py-2 prose prose-sm max-w-none focus-within:ring-2 focus-within:ring-navy/20 focus-within:border-navy/50 transition-colors [&_.ce-block__content]:max-w-none [&_.ce-toolbar__content]:max-w-none"
    />
  );
}

/** Save the editor's current content imperatively */
export async function saveEditor(
  editorRef: React.RefObject<EditorJS | null>
): Promise<OutputData | null> {
  if (!editorRef.current) return null;
  try {
    return await editorRef.current.save();
  } catch {
    return null;
  }
}