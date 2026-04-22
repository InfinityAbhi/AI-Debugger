interface CodeInputProps {
  code: string;
  setCode: (code: string) => void;
  language: string;
  setLanguage: (lang: string) => void;
  mode: string;
  setMode: (mode: string) => void;
  onDebug: () => void;
  loading: boolean;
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
  { value: "normal", label: "Normal", desc: "Clear & helpful" },
  { value: "brutal", label: "Brutal Mode", desc: "Roasts your code" },
  { value: "interview", label: "Interview Mode", desc: "Interviewer feedback" },
];

export default function CodeInput({
  code,
  setCode,
  language,
  setLanguage,
  mode,
  setMode,
  onDebug,
  loading,
}: CodeInputProps) {
  return (
    <div className="code-input-panel">
      <div className="controls">
        <div className="control-group">
          <label>Language</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mode-selector">
          {modes.map((m) => (
            <button
              key={m.value}
              className={`mode-btn ${mode === m.value ? "active" : ""} ${m.value === "brutal" ? "brutal" : ""} ${m.value === "interview" ? "interview" : ""}`}
              onClick={() => setMode(m.value)}
              title={m.desc}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        className="code-editor"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder={`Paste your ${language} code here...`}
        spellCheck={false}
      />

      <button
        className="debug-btn"
        onClick={onDebug}
        disabled={loading || !code.trim()}
      >
        {loading ? (
          <>
            <span className="spinner" /> Analyzing...
          </>
        ) : (
          "Debug My Code"
        )}
      </button>
    </div>
  );
}
