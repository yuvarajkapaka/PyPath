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
    { token: "", foreground: "DCE6F5" },
    { token: "keyword", foreground: "FFD43B" },
    { token: "string", foreground: "8FD6A8" },
    { token: "string.escape", foreground: "B7F0C9" },
    { token: "number", foreground: "F6A86B" },
    { token: "comment", foreground: "5E6E8C", fontStyle: "italic" },
    { token: "identifier", foreground: "DCE6F5" },
    { token: "delimiter", foreground: "8FA3C2" },
    { token: "tag", foreground: "C7A6FF" },
    { token: "type", foreground: "7FC1FF" },
  ],
  colors: {
    "editor.background": "#0A1020",
    "editor.foreground": "#DCE6F5",
    "editor.lineHighlightBackground": "#FFFFFF07",
    "editor.lineHighlightBorder": "#00000000",
    "editorLineNumber.foreground": "#344360",
    "editorLineNumber.activeForeground": "#8A99B2",
    "editorCursor.foreground": "#FFD43B",
    "editor.selectionBackground": "#3776AB66",
    "editor.inactiveSelectionBackground": "#3776AB33",
    "editorIndentGuide.background1": "#FFFFFF0C",
    "editorIndentGuide.activeBackground1": "#FFFFFF22",
    "editorBracketMatch.background": "#3776AB33",
    "editorBracketMatch.border": "#4F91D088",
    "editorWidget.background": "#121C31",
    "editorWidget.border": "#FFFFFF1A",
    "editorHoverWidget.background": "#121C31",
    "editorHoverWidget.border": "#FFFFFF1A",
    "editorSuggestWidget.background": "#121C31",
    "editorSuggestWidget.border": "#FFFFFF1A",
    "editorSuggestWidget.selectedBackground": "#3776AB55",
    "editorError.foreground": "#FF7F6E",
    "scrollbarSlider.background": "#FFFFFF12",
    "scrollbarSlider.hoverBackground": "#FFFFFF22",
    "scrollbarSlider.activeBackground": "#FFFFFF30",
    "editorGutter.background": "#0A1020",
    focusBorder: "#00000000",
  },
});

monaco.editor.defineTheme("pypath-light", {
  base: "vs",
  inherit: true,
  rules: [
    { token: "", foreground: "0F172A" },
    { token: "keyword", foreground: "2C6497", fontStyle: "bold" },
    { token: "string", foreground: "1F7A4D" },
    { token: "number", foreground: "B4561B" },
    { token: "comment", foreground: "8492A6", fontStyle: "italic" },
    { token: "identifier", foreground: "0F172A" },
    { token: "delimiter", foreground: "51617A" },
    { token: "tag", foreground: "7A3FD1" },
    { token: "type", foreground: "2C6497" },
  ],
  colors: {
    "editor.background": "#FBFCFE",
    "editor.lineHighlightBackground": "#3776AB0A",
    "editor.lineHighlightBorder": "#00000000",
    "editorLineNumber.foreground": "#B4BFCE",
    "editorLineNumber.activeForeground": "#51617A",
    "editorCursor.foreground": "#3776AB",
    "editor.selectionBackground": "#3776AB33",
    "editorIndentGuide.background1": "#0F172A10",
    "editorGutter.background": "#FBFCFE",
    "editorError.foreground": "#E0533F",
    focusBorder: "#00000000",
  },
});

export { monaco };
