/**
 * Monaco, bundled locally with only the Python grammar.
 * This module is only imported lazily (see CodeEditor.tsx).
 */
import * as monaco from "monaco-editor/editor/editor.api";
import { conf as pythonConf, language as pythonLanguage } from "monaco-editor/languages/definitions/python/python";
// editor.api is Monaco's bare core. Add the everyday editing features people expect from VS Code
// (no autocomplete: learners type their own code). Each is listed in monaco-editor/features/.
import "monaco-editor/features/codicon/register";
import "monaco-editor/features/comment/register"; // Ctrl+/
import "monaco-editor/features/bracketMatching/register"; // highlight the matching bracket
import "monaco-editor/features/clipboard/register";
import "monaco-editor/features/cursorUndo/register";
import "monaco-editor/features/dnd/register"; // drag selected text
import "monaco-editor/features/find/register"; // Ctrl+F, Ctrl+H
import "monaco-editor/features/indentation/register";
import "monaco-editor/features/lineSelection/register"; // Ctrl+L
import "monaco-editor/features/linesOperations/register"; // Alt+↑/↓ move, Shift+Alt+↓ copy, Ctrl+Shift+K delete
import "monaco-editor/features/multicursor/register"; // Ctrl+D, Alt+click
import "monaco-editor/features/smartSelect/register"; // Shift+Alt+→ grow the selection
import "monaco-editor/features/wordHighlighter/register"; // other uses of the word under the cursor
import "monaco-editor/features/wordOperations/register"; // Ctrl+←/→, Ctrl+Backspace
import "monaco-editor/features/wordPartOperations/register";
import "monaco-editor/features/toggleTabFocusMode/register"; // Ctrl+M: let Tab leave the editor
import "monaco-editor/features/readOnlyMessage/register";
import EditorWorker from "monaco-editor/editor/editor.worker?worker";
import { loader } from "@monaco-editor/react";

self.MonacoEnvironment = {
  getWorker: () => new EditorWorker(),
};

loader.config({ monaco });

/*
 * Python, registered up front (Monaco's own register file loads it lazily) with indentation rules
 * like VS Code's: indent after a line ending in ":" (a trailing comment is fine), move
 * else/elif/except/finally back out as you type the ":", and step out after pass/return/break/…
 */
const BLOCK = "(?:async\\s+)?(?:def|class|for|if|elif|else|while|try|with|finally|except|match|case)\\b";
const OPENS_BLOCK = new RegExp(`^\\s*${BLOCK}.*:\\s*(?:#.*)?$`);
monaco.languages.register({ id: "python", extensions: [".py"], aliases: ["Python", "py"] });
monaco.languages.setMonarchTokensProvider("python", pythonLanguage);
monaco.languages.setLanguageConfiguration("python", {
  ...pythonConf,
  indentationRules: {
    increaseIndentPattern: OPENS_BLOCK,
    decreaseIndentPattern: /^\s*(?:elif|else|except|finally)\b.*:\s*(?:#.*)?$/,
  },
  onEnterRules: [
    { beforeText: OPENS_BLOCK, action: { indentAction: monaco.languages.IndentAction.Indent } },
    {
      // Nothing more can run in this block after these. (A return with brackets may continue on the next line, so it keeps its indent.)
      beforeText: /^\s*(?:pass|break|continue|(?:return|raise)(?:\s+[^([{#]*)?)\s*(?:#.*)?$/,
      action: { indentAction: monaco.languages.IndentAction.Outdent },
    },
  ],
});

monaco.editor.defineTheme("pypath-dark", {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "", foreground: "ECE5D8" },
    { token: "keyword", foreground: "F2C14E" },
    { token: "string", foreground: "A5CC8C" },
    { token: "string.escape", foreground: "C9E2B6" },
    { token: "number", foreground: "EF8A5A" },
    { token: "comment", foreground: "878074", fontStyle: "italic" },
    { token: "identifier", foreground: "ECE5D8" },
    { token: "delimiter", foreground: "A39A8C" },
    { token: "tag", foreground: "B8A6F0" },
    { token: "type", foreground: "6CC7BB" },
  ],
  colors: {
    "editor.background": "#100F0E",
    "editor.foreground": "#ECE5D8",
    "editor.lineHighlightBackground": "#FFF4E108",
    "editor.lineHighlightBorder": "#00000000",
    "editorLineNumber.foreground": "#4A453E",
    "editorLineNumber.activeForeground": "#9A9184",
    "editorCursor.foreground": "#F2C14E",
    "editor.selectionBackground": "#1A7F7566",
    "editor.inactiveSelectionBackground": "#1A7F7533",
    "editorIndentGuide.background1": "#FFF4E10C",
    "editorIndentGuide.activeBackground1": "#FFF4E122",
    "editorBracketMatch.background": "#1A7F7533",
    "editorBracketMatch.border": "#4CC2B488",
    "editorWidget.background": "#1F1D1A",
    "editorWidget.border": "#FFF4E11A",
    "editorHoverWidget.background": "#1F1D1A",
    "editorHoverWidget.border": "#FFF4E11A",
    "editorSuggestWidget.background": "#1F1D1A",
    "editorSuggestWidget.border": "#FFF4E11A",
    "editorSuggestWidget.selectedBackground": "#1A7F7555",
    "editorError.foreground": "#EC6A55",
    "scrollbarSlider.background": "#FFF4E112",
    "scrollbarSlider.hoverBackground": "#FFF4E122",
    "scrollbarSlider.activeBackground": "#FFF4E130",
    "editorGutter.background": "#100F0E",
    focusBorder: "#00000000",
  },
});

monaco.editor.defineTheme("pypath-light", {
  base: "vs",
  inherit: true,
  rules: [
    { token: "", foreground: "1F1B16" },
    { token: "keyword", foreground: "11655D", fontStyle: "bold" },
    { token: "string", foreground: "3F7A2A" },
    { token: "number", foreground: "B5541F" },
    { token: "comment", foreground: "766E62", fontStyle: "italic" },
    { token: "identifier", foreground: "1F1B16" },
    { token: "delimiter", foreground: "5D564C" },
    { token: "tag", foreground: "6B4FC4" },
    { token: "type", foreground: "11655D" },
  ],
  colors: {
    "editor.background": "#FFFDF9",
    "editor.lineHighlightBackground": "#17756C0A",
    "editor.lineHighlightBorder": "#00000000",
    "editorLineNumber.foreground": "#C2BAAD",
    "editorLineNumber.activeForeground": "#5D564C",
    "editorCursor.foreground": "#17756C",
    "editor.selectionBackground": "#17756C33",
    "editorIndentGuide.background1": "#30241210",
    "editorGutter.background": "#FFFDF9",
    "editorError.foreground": "#C23F2C",
    focusBorder: "#00000000",
  },
});

export { monaco };
