"use client"

import * as React from "react"
import { LexicalComposer } from "@lexical/react/LexicalComposer"
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin"
import { ContentEditable } from "@lexical/react/LexicalContentEditable"
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin"
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary"
import { HeadingNode, QuoteNode } from "@lexical/rich-text"
import { ListItemNode, ListNode } from "@lexical/list"
import { CodeNode } from "@lexical/code"
import { LinkNode } from "@lexical/link"
import { ListPlugin } from "@lexical/react/LexicalListPlugin"
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin"
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin"
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin"
import { TRANSFORMERS } from "@lexical/markdown"
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext"
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Code,
  Undo,
  Redo,
  Heading1,
  Heading2,
  Heading3,
} from "lucide-react"
import { $getRoot, $getSelection, EditorState } from "lexical"
import { $setBlocksType } from "@lexical/selection"
import { $createParagraphNode } from "lexical"
import { $createHeadingNode } from "@lexical/rich-text"
import {
  FORMAT_TEXT_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  UNDO_COMMAND,
  REDO_COMMAND,
} from "lexical"
import { INSERT_ORDERED_LIST_COMMAND, INSERT_UNORDERED_LIST_COMMAND } from "@lexical/list"
import { $createQuoteNode } from "@lexical/rich-text"
import { $createCodeNode } from "@lexical/code"
import { Button } from "./button"
import { Separator } from "./separator"
import { cn } from "@/lib/utils"

const theme = {
  paragraph: "mb-2",
  heading: {
    h1: "text-3xl font-bold mb-4",
    h2: "text-2xl font-bold mb-3",
    h3: "text-xl font-bold mb-2",
  },
  list: {
    ol: "list-decimal ml-6 mb-2",
    ul: "list-disc ml-6 mb-2",
    listitem: "mb-1",
  },
  quote: "border-l-4 border-gray-300 pl-4 italic mb-2",
  code: "bg-gray-100 dark:bg-gray-800 rounded p-2 font-mono text-sm mb-2 block",
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
    code: "bg-gray-100 dark:bg-gray-800 rounded px-1 font-mono text-sm",
  },
}

function onError(error: Error) {
  console.error(error)
}

function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext()

  const formatHeading = (headingSize: "h1" | "h2" | "h3") => {
    editor.update(() => {
      const selection = $getSelection()
      if (selection !== null) {
        $setBlocksType(selection, () => $createHeadingNode(headingSize))
      }
    })
  }

  const formatParagraph = () => {
    editor.update(() => {
      const selection = $getSelection()
      if (selection !== null) {
        $setBlocksType(selection, () => $createParagraphNode())
      }
    })
  }

  const formatQuote = () => {
    editor.update(() => {
      const selection = $getSelection()
      if (selection !== null) {
        $setBlocksType(selection, () => $createQuoteNode())
      }
    })
  }

  const formatCode = () => {
    editor.update(() => {
      const selection = $getSelection()
      if (selection !== null) {
        $setBlocksType(selection, () => $createCodeNode())
      }
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-1 border-b bg-muted/50 p-2">
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
          type="button"
        >
          <Undo className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
          type="button"
        >
          <Redo className="size-4" />
        </Button>
      </div>
      <Separator orientation="vertical" className="h-8" />
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => formatHeading("h1")}
          type="button"
        >
          <Heading1 className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => formatHeading("h2")}
          type="button"
        >
          <Heading2 className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => formatHeading("h3")}
          type="button"
        >
          <Heading3 className="size-4" />
        </Button>
      </div>
      <Separator orientation="vertical" className="h-8" />
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")}
          type="button"
        >
          <Bold className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")}
          type="button"
        >
          <Italic className="size-4" />
        </Button>
      </div>
      <Separator orientation="vertical" className="h-8" />
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)}
          type="button"
        >
          <List className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={() => editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined)}
          type="button"
        >
          <ListOrdered className="size-4" />
        </Button>
      </div>
      <Separator orientation="vertical" className="h-8" />
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={formatQuote}
          type="button"
        >
          <Quote className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-8"
          onClick={formatCode}
          type="button"
        >
          <Code className="size-4" />
        </Button>
      </div>
    </div>
  )
}

interface RichTextEditorProps {
  onChange?: (editorState: EditorState) => void
  initialValue?: string
  placeholder?: string
  className?: string
}

export function RichTextEditor({
  onChange,
  initialValue,
  placeholder = "Enter text...",
  className,
}: RichTextEditorProps) {
  const initialConfig = {
    namespace: "RichTextEditor",
    theme,
    onError,
    nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode, LinkNode],
  }

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className={cn("relative rounded-lg border", className)}>
        <ToolbarPlugin />
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable className="min-h-[300px] resize-none overflow-auto p-4 text-sm outline-none" />
            }
            placeholder={
              <div className="pointer-events-none absolute left-4 top-4 text-sm text-muted-foreground">
                {placeholder}
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>
        <HistoryPlugin />
        <ListPlugin />
        <LinkPlugin />
        <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
        {onChange && <OnChangePlugin onChange={onChange} />}
      </div>
    </LexicalComposer>
  )
}
