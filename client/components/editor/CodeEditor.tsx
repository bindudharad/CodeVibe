"use client";

import { useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import type { editor } from "monaco-editor";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function CodeEditor({
  code,
  onChange,
  activeLine
}: {
  code: string;
  onChange: (value: string) => void;
  activeLine?: number;
}) {
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<typeof import("monaco-editor") | null>(null);
  const decorationsRef = useRef<editor.IEditorDecorationsCollection | null>(null);

  useEffect(() => {
    if (!editorRef.current || !monacoRef.current || !activeLine) return;
    decorationsRef.current?.clear();
    decorationsRef.current = editorRef.current.createDecorationsCollection([
      {
        range: new monacoRef.current.Range(activeLine, 1, activeLine, 1),
        options: {
          isWholeLine: true,
          className: "bg-cyan-400/10",
          glyphMarginClassName: "bg-cyan-300 rounded-full"
        }
      }
    ]);
    editorRef.current.revealLineInCenterIfOutsideViewport(activeLine);
  }, [activeLine]);

  return (
    <GlassPanel className="h-[620px] overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyanPulse">Monaco IDE</p>
          <h2 className="text-base font-bold text-white">Signal Editor</h2>
        </div>
        <span className="rounded-md bg-mint/10 px-3 py-1 text-xs font-bold text-mint">JavaScript</span>
      </div>
      <Editor
        height="565px"
        language="javascript"
        theme="vs-dark"
        value={code}
        onChange={(value) => onChange(value || "")}
        options={{
          minimap: { enabled: false },
          fontSize: 15,
          lineHeight: 24,
          padding: { top: 18 },
          smoothScrolling: true,
          cursorBlinking: "smooth",
          wordWrap: "on",
          glyphMargin: true
        }}
        onMount={(editor, monaco) => {
          editorRef.current = editor;
          monacoRef.current = monaco;
        }}
      />
    </GlassPanel>
  );
}
