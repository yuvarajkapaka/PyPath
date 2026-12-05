/**
 * Monaco, bundled locally with only the Python grammar.
 * This module is only imported lazily (see CodeEditor.tsx).
 */
import * as monaco from "monaco-editor/editor/editor.api";
import "monaco-editor/languages/definitions/python/register";
import EditorWorker from "monaco-editor/editor/editor.worker?worker";
import { loader } from "@monaco-editor/react";

self.MonacoEnvironment = {
  getWorker: () => new EditorWorker(),
};

loader.config({ monaco });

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
