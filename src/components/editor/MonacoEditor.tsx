import { useEffect, useRef, useState } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import { monaco } from "./monacoSetup";
import { useSettings } from "@/store/settingsStore";
import type { CodeEditorProps } from "./CodeEditor";

import { LINE_HEIGHT, PADDING } from "./StaticCode";

// Make sure the code font is loaded before Monaco measures it.
const fontReady =
  typeof document !== "undefined"
    ? document.fonts.load("14px 'JetBrains Mono Variable'").then(() => monaco.editor.remeasureFonts())
    : Promise.resolve();

export default function MonacoEditor({
  value,
  onChange,
  onRun,
  onCheck,
  error,
  highlightLine,
  readOnly,
  minLines = 6,
  maxLines = 28,
  ariaLabel = "Python code editor",
  autoFocus,
  initialPosition,
}: CodeEditorProps) {
  const theme = useSettings((s) => s.theme);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const decorations = useRef<monaco.editor.IEditorDecorationsCollection | null>(null);
  const [height, setHeight] = useState(Math.max(minLines, value.split("\n").length) * LINE_HEIGHT + PADDING * 2);

  // Keep the latest callbacks without re-registering Monaco commands.
  const cb = useRef({ onRun, onCheck });
  cb.current = { onRun, onCheck };

  // The editor owns its text. A new `value` from outside (Reset, a solution, a trace) replaces it, but our
  // own edits coming back from the parent are ignored: pushing those back raced fast typing and could
  // drop the indent Enter had just added.
  const sent = useRef(value);
  useEffect(() => {
    const model = editorRef.current?.getModel();
    if (!model || value === sent.current) return;
    sent.current = value;
    if (model.getValue() === value) return;
    if (readOnly) model.setValue(value);
    else {
      editorRef.current!.executeEdits("external", [{ range: model.getFullModelRange(), text: value, forceMoveMarkers: true }]);
      editorRef.current!.pushUndoStop();
    }
  }, [value, readOnly]);

  const handleMount: OnMount = (editor, m) => {
    editorRef.current = editor;
    decorations.current = editor.createDecorationsCollection();
    // "\n" line ends everywhere (Monaco would use "\r\n" on Windows), so saved and shared code is the same on every OS.
    editor.getModel()?.setEOL(m.editor.EndOfLineSequence.LF);
    if (import.meta.env.DEV) {
      // Lets automated browser checks set code directly.
      const w = window as unknown as { __pypathEditors?: Set<typeof editor> };
      (w.__pypathEditors ??= new Set()).add(editor);
      editor.onDidDispose(() => w.__pypathEditors?.delete(editor));
    }
    void fontReady.then(() => editor.layout());

    editor.addCommand(m.KeyMod.CtrlCmd | m.KeyCode.Enter, () => cb.current.onRun?.());
    editor.addCommand(m.KeyMod.CtrlCmd | m.KeyMod.Shift | m.KeyCode.Enter, () => cb.current.onCheck?.());

    const fit = () => {
      const lines = Math.min(Math.max(editor.getModel()?.getLineCount() ?? 1, minLines), maxLines);
      setHeight(lines * LINE_HEIGHT + PADDING * 2);
    };
    editor.onDidChangeModelContent(fit);
    fit();
    if (initialPosition) {
      editor.setPosition(initialPosition);
      editor.revealLineInCenterIfOutsideViewport(initialPosition.lineNumber);
    }
    if (autoFocus) editor.focus();
  };

  // Error squiggle + soft red line background.
  useEffect(() => {
    const editor = editorRef.current;
    const model = editor?.getModel();
    if (!editor || !model) return;
    if (error?.line && error.line <= model.getLineCount()) {
      const line = error.line;
      monaco.editor.setModelMarkers(model, "pypath", [
        {
          startLineNumber: line,
          endLineNumber: line,
          startColumn: model.getLineFirstNonWhitespaceColumn(line) || 1,
          endColumn: model.getLineMaxColumn(line),
          message: error.message,
          severity: monaco.MarkerSeverity.Error,
        },
      ]);
      decorations.current?.set([
        { range: new monaco.Range(line, 1, line, 1), options: { isWholeLine: true, className: "pp-error-line" } },
      ]);
    } else {
      monaco.editor.setModelMarkers(model, "pypath", []);
      decorations.current?.clear();
    }
  }, [error]);

  // Current line in Visualize mode.
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || error?.line) return;
    if (highlightLine) {
      decorations.current?.set([
        {
          range: new monaco.Range(highlightLine, 1, highlightLine, 1),
          options: { isWholeLine: true, className: "pp-step-line", linesDecorationsClassName: "pp-step-gutter" },
        },
      ]);
      editor.revealLineInCenterIfOutsideViewport(highlightLine, monaco.editor.ScrollType.Smooth);
    } else {
      decorations.current?.clear();
    }
  }, [highlightLine, error]);

  return (
    <div style={{ height }} className="pp-monaco" data-code-editor={readOnly ? undefined : ""}>
      <Editor
        height="100%"
        language="python"
        defaultValue={value}
        theme={theme === "dark" ? "pypath-dark" : "pypath-light"}
        onChange={(v) => {
          sent.current = v ?? "";
          onChange?.(v ?? "");
        }}
        onMount={handleMount}
        loading={null}
        options={{
          readOnly,
          ariaLabel,
          fontFamily: "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace",
          fontSize: 14,
          lineHeight: LINE_HEIGHT,
          padding: { top: PADDING, bottom: PADDING },
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          overviewRulerLanes: 0,
          hideCursorInOverviewRuler: true,
          overviewRulerBorder: false,
          renderLineHighlight: "line",
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
          smoothScrolling: true,
          tabSize: 4,
          insertSpaces: true,
          detectIndentation: false,
          autoIndent: "full",
          folding: false,
          glyphMargin: false,
          lineNumbersMinChars: 3,
          lineDecorationsWidth: 10,
          automaticLayout: true,
          fixedOverflowWidgets: true,
          contextmenu: false,
          quickSuggestions: false,
          suggestOnTriggerCharacters: false,
          wordBasedSuggestions: "off",
          parameterHints: { enabled: false },
          stickyScroll: { enabled: false },
          guides: { indentation: true, bracketPairs: false },
          bracketPairColorization: { enabled: false },
          scrollbar: { alwaysConsumeMouseWheel: false, verticalScrollbarSize: 8, horizontalScrollbarSize: 8, useShadows: false },
          unicodeHighlight: { ambiguousCharacters: false },
        }}
      />
    </div>
  );
}
