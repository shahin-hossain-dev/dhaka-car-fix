"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bold, Italic, Underline, Strikethrough, Code, Quote,
  Heading1, Heading2, Heading3, List, ListOrdered,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Undo2, Redo2, Link2, Unlink, Pencil, Check, X as CloseIcon,
  Table as TableIcon,
} from "lucide-react";
import {
  $getSelection,
  $isRangeSelection,
  $getRoot,
  $createParagraphNode,
  $isElementNode,
  $isDecoratorNode,
  $getNearestNodeFromDOMNode,
  FORMAT_TEXT_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  SELECTION_CHANGE_COMMAND,
  UNDO_COMMAND,
  REDO_COMMAND,
  CAN_UNDO_COMMAND,
  CAN_REDO_COMMAND,
  COMMAND_PRIORITY_LOW,
  type LexicalEditor,
  type ElementFormatType,
} from "lexical";
import { $setBlocksType, $patchStyleText } from "@lexical/selection";
import {
  $createHeadingNode, $createQuoteNode, $isHeadingNode, $isQuoteNode, HeadingNode, QuoteNode,
} from "@lexical/rich-text";
import {
  ListNode, ListItemNode, $isListNode,
  INSERT_UNORDERED_LIST_COMMAND, INSERT_ORDERED_LIST_COMMAND,
} from "@lexical/list";
import { LinkNode, TOGGLE_LINK_COMMAND, $isLinkNode } from "@lexical/link";
import { TableNode, TableRowNode, TableCellNode, INSERT_TABLE_COMMAND } from "@lexical/table";
import { $generateHtmlFromNodes, $generateNodesFromDOM } from "@lexical/html";
import { mergeRegister, $getNearestNodeOfType } from "@lexical/utils";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
}

const FONT_SIZES = [
  { label: "Small", px: "13px" },
  { label: "Normal", px: "15px" },
  { label: "Large", px: "19px" },
  { label: "X-Large", px: "24px" },
  { label: "Huge", px: "32px" },
];

/** Populates a freshly created editor from a saved HTML string (or an empty paragraph if there's none yet). */
function $prepopulate(editor: LexicalEditor, html: string) {
  const root = $getRoot();
  if (!html) {
    root.append($createParagraphNode());
    return;
  }

  const dom = new DOMParser().parseFromString(html, "text/html");
  const nodes = $generateNodesFromDOM(editor, dom);

  for (const node of nodes) {
    if ($isElementNode(node) || $isDecoratorNode(node)) {
      root.append(node);
    } else {
      // Legacy content saved by the old plain contentEditable editor can contain
      // bare text directly at the top level, which Lexical's root disallows.
      const paragraph = $createParagraphNode();
      paragraph.append(node);
      root.append(paragraph);
    }
  }

  if (root.getChildrenSize() === 0) {
    root.append($createParagraphNode());
  }
}

function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const [blockType, setBlockType] = useState("paragraph");
  const [alignment, setAlignment] = useState<ElementFormatType>("left");
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [colorValue, setColorValue] = useState("#111111");
  const [hexInput, setHexInput] = useState("#111111");

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          const selection = $getSelection();
          if ($isRangeSelection(selection)) {
            setIsBold(selection.hasFormat("bold"));
            setIsItalic(selection.hasFormat("italic"));
            setIsUnderline(selection.hasFormat("underline"));
            setIsStrikethrough(selection.hasFormat("strikethrough"));
            setIsCode(selection.hasFormat("code"));

            const anchorNode = selection.anchor.getNode();
            const element = anchorNode.getKey() === "root" ? anchorNode : anchorNode.getTopLevelElementOrThrow();
            const list = $isListNode(element) ? element : $getNearestNodeOfType(anchorNode, ListNode);
            if (list) {
              setBlockType(list.getListType());
            } else if ($isHeadingNode(element)) {
              setBlockType(element.getTag());
            } else if ($isQuoteNode(element)) {
              setBlockType("quote");
            } else {
              setBlockType("paragraph");
            }
            if ($isElementNode(element)) {
              setAlignment(element.getFormatType() || "left");
            }
          }
        });
      }),
      editor.registerCommand(CAN_UNDO_COMMAND, (canUndoNow) => {
        setCanUndo(canUndoNow);
        return false;
      }, COMMAND_PRIORITY_LOW),
      editor.registerCommand(CAN_REDO_COMMAND, (canRedoNow) => {
        setCanRedo(canRedoNow);
        return false;
      }, COMMAND_PRIORITY_LOW),
    );
  }, [editor]);

  const formatHeading = useCallback((tag: "h1" | "h2" | "h3") => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createHeadingNode(tag));
      }
    });
  }, [editor]);

  const formatQuote = useCallback(() => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $setBlocksType(selection, () => $createQuoteNode());
      }
    });
  }, [editor]);

  const formatAlign = useCallback((alignment: ElementFormatType) => {
    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, alignment);
  }, [editor]);

  const applyFontSize = useCallback((px: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $patchStyleText(selection, { "font-size": px });
      }
    });
  }, [editor]);

  const applyColor = useCallback((color: string) => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        $patchStyleText(selection, { color });
      }
    });
  }, [editor]);

  const commitHexInput = useCallback((raw: string) => {
    const trimmed = raw.trim();
    const withHash = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
    if (/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(withHash)) {
      setColorValue(withHash);
      setHexInput(withHash);
      applyColor(withHash);
    } else {
      setHexInput(colorValue);
    }
  }, [applyColor, colorValue]);

  const insertLink = useCallback(() => {
    const url = window.prompt("Link URL:", "https://");
    if (!url) return;
    editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
  }, [editor]);

  const removeLink = useCallback(() => {
    editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
  }, [editor]);

  const insertTable = useCallback(() => {
    const size = window.prompt("Table size (rows x columns):", "3x3");
    if (!size) return;
    const [rows, columns] = size.split(/x/i).map((n) => n.trim());
    if (!rows || !columns || !Number(rows) || !Number(columns)) return;
    editor.dispatchCommand(INSERT_TABLE_COMMAND, { rows, columns });
  }, [editor]);

  const toolbarBtn = (
    onClick: () => void,
    icon: React.ReactNode,
    title: string,
    active?: boolean,
    disabled?: boolean,
  ) => (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onMouseDown={(e) => { e.preventDefault(); onClick(); }}
      className={`rounded p-1.5 transition-colors hover:bg-ink/8 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "bg-ink/10 text-ink" : "text-muted"
      }`}
    >
      {icon}
    </button>
  );

  return (
    <div className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 rounded-t-lg border-b border-line bg-bone px-2 py-1.5">
      {toolbarBtn(() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold"), <Bold size={14} />, "Bold", isBold)}
      {toolbarBtn(() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic"), <Italic size={14} />, "Italic", isItalic)}
      {toolbarBtn(() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline"), <Underline size={14} />, "Underline", isUnderline)}
      {toolbarBtn(() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "strikethrough"), <Strikethrough size={14} />, "Strikethrough", isStrikethrough)}
      {toolbarBtn(() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "code"), <Code size={14} />, "Inline Code", isCode)}
      <div className="mx-1 h-4 w-px bg-line" />
      {toolbarBtn(() => formatHeading("h1"), <Heading1 size={14} />, "Heading 1", blockType === "h1")}
      {toolbarBtn(() => formatHeading("h2"), <Heading2 size={14} />, "Heading 2", blockType === "h2")}
      {toolbarBtn(() => formatHeading("h3"), <Heading3 size={14} />, "Heading 3", blockType === "h3")}
      {toolbarBtn(formatQuote, <Quote size={14} />, "Quote", blockType === "quote")}
      <div className="mx-1 h-4 w-px bg-line" />
      {toolbarBtn(() => editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined), <List size={14} />, "Bullet List", blockType === "bullet")}
      {toolbarBtn(() => editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined), <ListOrdered size={14} />, "Numbered List", blockType === "number")}
      <div className="mx-1 h-4 w-px bg-line" />
      {toolbarBtn(insertTable, <TableIcon size={14} />, "Insert Table")}
      <div className="mx-1 h-4 w-px bg-line" />
      {toolbarBtn(() => formatAlign("left"), <AlignLeft size={14} />, "Align Left", alignment === "left" || alignment === "")}
      {toolbarBtn(() => formatAlign("center"), <AlignCenter size={14} />, "Align Center", alignment === "center")}
      {toolbarBtn(() => formatAlign("right"), <AlignRight size={14} />, "Align Right", alignment === "right")}
      {toolbarBtn(() => formatAlign("justify"), <AlignJustify size={14} />, "Justify", alignment === "justify")}
      <div className="mx-1 h-4 w-px bg-line" />
      <select
        title="Font size"
        defaultValue=""
        onMouseDown={(e) => e.stopPropagation()}
        onChange={(e) => {
          if (e.target.value) applyFontSize(e.target.value);
          e.target.value = "";
        }}
        className="rounded border border-transparent bg-transparent px-1 py-1 text-xs text-muted outline-none hover:border-line hover:text-ink"
      >
        <option value="" disabled>Size</option>
        {FONT_SIZES.map((s) => (
          <option key={s.px} value={s.px}>{s.label}</option>
        ))}
      </select>
      <input
        type="color"
        title="Text color"
        value={colorValue}
        onMouseDown={(e) => e.stopPropagation()}
        onChange={(e) => {
          setColorValue(e.target.value);
          setHexInput(e.target.value);
          applyColor(e.target.value);
        }}
        className="h-6 w-6 cursor-pointer rounded border border-line bg-transparent p-0.5"
      />
      <input
        type="text"
        title="Hex color code"
        value={hexInput}
        onMouseDown={(e) => e.stopPropagation()}
        onChange={(e) => setHexInput(e.target.value)}
        onBlur={(e) => commitHexInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") { e.preventDefault(); commitHexInput(e.currentTarget.value); }
        }}
        placeholder="#000000"
        spellCheck={false}
        className="w-20 rounded border border-line bg-transparent px-1.5 py-1 text-xs text-ink placeholder:text-muted outline-none focus:border-primary"
      />
      <div className="mx-1 h-4 w-px bg-line" />
      {toolbarBtn(insertLink, <Link2 size={14} />, "Insert Link")}
      {toolbarBtn(removeLink, <Unlink size={14} />, "Remove Link")}
      <div className="mx-1 h-4 w-px bg-line" />
      {toolbarBtn(() => editor.dispatchCommand(UNDO_COMMAND, undefined), <Undo2 size={14} />, "Undo", false, !canUndo)}
      {toolbarBtn(() => editor.dispatchCommand(REDO_COMMAND, undefined), <Redo2 size={14} />, "Redo", false, !canRedo)}
    </div>
  );
}

/** Shows the target URL when hovering or clicking a link, with inline edit/remove actions. */
function LinkPreviewPlugin() {
  const [editor] = useLexicalComposerContext();
  const [target, setTarget] = useState<HTMLAnchorElement | null>(null);
  const [rect, setRect] = useState<{ top: number; left: number } | null>(null);
  const [url, setUrl] = useState("");
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState("");
  const popupRef = useRef<HTMLDivElement>(null);
  const editingRef = useRef(editing);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    editingRef.current = editing;
  }, [editing]);

  const cancelHide = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const show = useCallback((anchor: HTMLAnchorElement) => {
    cancelHide();
    const box = anchor.getBoundingClientRect();
    setTarget(anchor);
    setUrl(anchor.getAttribute("href") ?? "");
    setRect({ top: box.bottom + 6, left: box.left });
    setEditing(false);
  }, [cancelHide]);

  const scheduleHide = useCallback(() => {
    if (editingRef.current) return;
    cancelHide();
    hideTimerRef.current = setTimeout(() => {
      if (!editingRef.current) setTarget(null);
    }, 250);
  }, [cancelHide]);

  useEffect(() => {
    const root = editor.getRootElement();
    if (!root) return;

    const onMouseOver = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (anchor && root.contains(anchor)) show(anchor);
    };
    const onMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget as Node | null;
      if (related && popupRef.current?.contains(related)) return;
      if ((e.target as HTMLElement).closest("a")) scheduleHide();
    };

    root.addEventListener("mouseover", onMouseOver);
    root.addEventListener("mouseout", onMouseOut);
    return () => {
      root.removeEventListener("mouseover", onMouseOver);
      root.removeEventListener("mouseout", onMouseOut);
    };
  }, [editor, show, scheduleHide]);

  useEffect(() => {
    return editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      () => {
        const selection = $getSelection();
        if ($isRangeSelection(selection) && selection.isCollapsed()) {
          const node = selection.anchor.getNode();
          const linkNode = $isLinkNode(node) ? node : $getNearestNodeOfType(node, LinkNode);
          if (linkNode) {
            const dom = editor.getElementByKey(linkNode.getKey());
            if (dom instanceof HTMLAnchorElement) show(dom);
          }
        }
        return false;
      },
      COMMAND_PRIORITY_LOW,
    );
  }, [editor, show]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onDocMouseDown = (e: MouseEvent) => {
      if (popupRef.current?.contains(e.target as Node)) return;
      setEditing(false);
      setTarget(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setEditing(false); setTarget(null); }
    };
    document.addEventListener("mousedown", onDocMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const startEdit = useCallback(() => {
    setEditValue(url);
    setEditing(true);
  }, [url]);

  const saveEdit = useCallback(() => {
    const anchor = target;
    const newUrl = editValue.trim();
    if (anchor && newUrl) {
      editor.update(() => {
        const node = $getNearestNodeFromDOMNode(anchor);
        if ($isLinkNode(node)) node.setURL(newUrl);
      });
      setUrl(newUrl);
    }
    setEditing(false);
  }, [editor, target, editValue]);

  const unlink = useCallback(() => {
    const anchor = target;
    if (!anchor) return;
    editor.update(() => {
      const node = $getNearestNodeFromDOMNode(anchor);
      if ($isLinkNode(node)) {
        const children = node.getChildren();
        children.forEach((child) => node.insertBefore(child));
        node.remove();
      }
    });
    setTarget(null);
  }, [editor, target]);

  if (!target || !rect) return null;

  return (
    <div
      ref={popupRef}
      onMouseEnter={cancelHide}
      onMouseLeave={scheduleHide}
      style={{ position: "fixed", top: rect.top, left: rect.left, zIndex: 60 }}
      className="flex items-center gap-1 rounded-lg border border-ink/10 bg-ink px-2 py-1.5 text-xs text-paper shadow-lg"
    >
      {editing ? (
        <>
          <input
            autoFocus
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); saveEdit(); }
              if (e.key === "Escape") { e.preventDefault(); setEditing(false); }
            }}
            className="w-48 rounded border border-white/20 bg-transparent px-2 py-1 text-xs text-paper outline-none focus:border-secondary"
          />
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={saveEdit} title="Save" className="rounded p-1 hover:bg-white/10">
            <Check size={13} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setEditing(false)} title="Cancel" className="rounded p-1 hover:bg-white/10">
            <CloseIcon size={13} />
          </button>
        </>
      ) : (
        <>
          <a href={url} target="_blank" rel="noopener noreferrer" className="max-w-56 truncate text-secondary hover:underline">
            {url}
          </a>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={startEdit} title="Edit link" className="rounded p-1 hover:bg-white/10">
            <Pencil size={13} />
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={unlink} title="Remove link" className="rounded p-1 hover:bg-white/10">
            <Unlink size={13} />
          </button>
        </>
      )}
    </div>
  );
}

export function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
  const handleChange = useCallback((_editorState: unknown, editor: LexicalEditor) => {
    editor.getEditorState().read(() => {
      onChange($generateHtmlFromNodes(editor, null));
    });
  }, [onChange]);

  return (
    <div className={`rounded-lg border border-line bg-paper ${className ?? ""}`}>
      <LexicalComposer
        initialConfig={{
          namespace: "service-rich-text-editor",
          theme: {},
          nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, LinkNode, TableNode, TableRowNode, TableCellNode],
          onError: (error) => console.error("[RichTextEditor]", error),
          editorState: (editor) => $prepopulate(editor, value),
        }}
      >
        <ToolbarPlugin />
        <div className="relative overflow-hidden rounded-b-lg">
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                className="prose prose-sm min-h-35 max-w-none p-3 text-sm text-ink outline-none focus:outline-none [&_a]:cursor-pointer [&_a]:text-sky-500 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-line [&_td]:p-2 [&_th]:border [&_th]:border-line [&_th]:bg-bone [&_th]:p-2"
              />
            }
            placeholder={
              <div className="pointer-events-none absolute top-3 left-3 text-sm text-muted">
                {placeholder}
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>
        <HistoryPlugin />
        <ListPlugin />
        <LinkPlugin />
        <TablePlugin />
        <LinkPreviewPlugin />
        <OnChangePlugin onChange={handleChange} ignoreSelectionChange />
      </LexicalComposer>
    </div>
  );
}
