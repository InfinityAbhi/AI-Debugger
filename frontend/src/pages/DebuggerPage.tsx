import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import CodeEditor from "../components/CodeEditor";
import ResultPanel from "../components/ResultPanel";

export interface DebugResult {
  explanation: string;
  fixed_code: string;
  suggestions: string[];
}

const languages = [
  { value: "python", label: "Python" },
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
];

const modes = [
  { value: "normal", label: "Normal", icon: "&#x1F9EA;" },
  { value: "brutal", label: "Brutal", icon: "&#x1F480;" },
  { value: "interview", label: "Interview", icon: "&#x1F454;" },
];

export default function DebuggerPage() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [mode, setMode] = useState("normal");
  const [result, setResult] = useState<DebugResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDebug = async () => {
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("http://localhost:8000/debug", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language, mode }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || "Something went wrong");
      }
      const data: DebugResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to connect to server"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="debugger-page">
      <Navbar />

      <div className="debugger-toolbar">
        <div className="toolbar-left">
          <div className="toolbar-group">
            <label>Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {languages.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="toolbar-center">
          <div className="mode-pills">
            {modes.map((m) => (
              <button
                key={m.value}
                className={`mode-pill ${mode === m.value ? "active" : ""} mode-${m.value}`}
                onClick={() => setMode(m.value)}
              >
                <span dangerouslySetInnerHTML={{ __html: m.icon }} />
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-right">
          <motion.button
            className="debug-button"
            onClick={handleDebug}
            disabled={loading || !code.trim()}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {loading ? (
              <>
                <span className="btn-spinner" /> Analyzing...
              </>
            ) : (
              <>
                <span className="btn-icon">&#x1F41B;</span> Debug
              </>
            )}
          </motion.button>
        </div>
      </div>

      <div className="debugger-layout">
        <div className="editor-pane">
          <div className="pane-header">
            <div className="pane-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="pane-title">
              input.{language === "cpp" ? "cpp" : language === "typescript" ? "ts" : language === "javascript" ? "js" : language}
            </span>
          </div>
          <CodeEditor
            code={code}
            setCode={setCode}
            language={language}
          />
        </div>

        <div className="result-pane">
          <div className="pane-header">
            <div className="pane-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="pane-title">output</span>
          </div>
          <AnimatePresence mode="wait">
            <ResultPanel
              key={loading ? "loading" : error ? "error" : result ? "result" : "empty"}
              result={result}
              error={error}
              loading={loading}
              language={language}
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
