import { useState } from "react";
import type { DebugResult } from "../App";

interface DebugOutputProps {
  result: DebugResult | null;
  error: string;
  loading: boolean;
}

export default function DebugOutput({
  result,
  error,
  loading,
}: DebugOutputProps) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.fixed_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="output-panel">
        <div className="loading-state">
          <div className="pulse-dot" />
          <p>Analyzing your code with AI...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="output-panel">
        <div className="error-state">
          <h3>Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="output-panel">
        <div className="empty-state">
          <p>Paste your code and hit "Debug My Code" to get started.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="output-panel">
      <div className="result-section">
        <h3>What's Wrong</h3>
        <div className="explanation">{result.explanation}</div>
      </div>

      <div className="result-section">
        <div className="fixed-code-header">
          <h3>Fixed Code</h3>
          <button className="copy-btn" onClick={copyCode}>
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <pre className="fixed-code">
          <code>{result.fixed_code}</code>
        </pre>
      </div>

      <div className="result-section">
        <h3>Suggestions</h3>
        <ul className="suggestions">
          {result.suggestions.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
