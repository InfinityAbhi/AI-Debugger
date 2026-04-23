import { useState } from "react";
import { motion } from "framer-motion";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import python from "react-syntax-highlighter/dist/esm/languages/hljs/python";
import javascript from "react-syntax-highlighter/dist/esm/languages/hljs/javascript";
import typescript from "react-syntax-highlighter/dist/esm/languages/hljs/typescript";
import java from "react-syntax-highlighter/dist/esm/languages/hljs/java";
import cpp from "react-syntax-highlighter/dist/esm/languages/hljs/cpp";
import go from "react-syntax-highlighter/dist/esm/languages/hljs/go";
import rust from "react-syntax-highlighter/dist/esm/languages/hljs/rust";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import type { DebugResult } from "../pages/DebuggerPage";

SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("java", java);
SyntaxHighlighter.registerLanguage("cpp", cpp);
SyntaxHighlighter.registerLanguage("c", cpp);
SyntaxHighlighter.registerLanguage("go", go);
SyntaxHighlighter.registerLanguage("rust", rust);

interface ResultPanelProps {
  result: DebugResult | null;
  error: string;
  loading: boolean;
  language: string;
}

const anim = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.35 },
};

export default function ResultPanel({
  result,
  error,
  loading,
  language,
}: ResultPanelProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"explanation" | "code" | "suggestions">("explanation");

  const copyCode = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.fixed_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <motion.div className="result-content result-loading" {...anim}>
        <div className="loading-animation">
          <div className="loading-bars">
            <span /><span /><span /><span /><span />
          </div>
          <p>AI is analyzing your code...</p>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div className="result-content result-error" {...anim}>
        <div className="error-box">
          <span className="error-icon">&#x26A0;</span>
          <h3>Error</h3>
          <p>{error}</p>
        </div>
      </motion.div>
    );
  }

  if (!result) {
    return (
      <motion.div className="result-content result-empty" {...anim}>
        <div className="empty-state">
          <div className="empty-icon">&#x1F50D;</div>
          <h3>No results yet</h3>
          <p>Paste your code on the left and hit Debug to get AI-powered analysis.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div className="result-content result-success" {...anim}>
      <div className="result-tabs">
        <button
          className={`result-tab ${activeTab === "explanation" ? "active" : ""}`}
          onClick={() => setActiveTab("explanation")}
        >
          <span>&#x1F4CB;</span> Explanation
        </button>
        <button
          className={`result-tab ${activeTab === "code" ? "active" : ""}`}
          onClick={() => setActiveTab("code")}
        >
          <span>&#x2705;</span> Fixed Code
        </button>
        <button
          className={`result-tab ${activeTab === "suggestions" ? "active" : ""}`}
          onClick={() => setActiveTab("suggestions")}
        >
          <span>&#x1F4A1;</span> Suggestions
          <span className="tab-badge">{result.suggestions.length}</span>
        </button>
      </div>

      <div className="result-tab-content">
        {activeTab === "explanation" && (
          <motion.div
            className="explanation-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {result.explanation}
          </motion.div>
        )}

        {activeTab === "code" && (
          <motion.div
            className="code-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <button className="copy-button" onClick={copyCode}>
              {copied ? "Copied!" : "Copy Code"}
            </button>
            <SyntaxHighlighter
              language={language}
              style={atomOneDark}
              customStyle={{
                background: "transparent",
                padding: "1rem",
                margin: 0,
                fontSize: "0.85rem",
                lineHeight: "1.6",
              }}
              showLineNumbers
              lineNumberStyle={{ color: "#444c5e", minWidth: "2.5em" }}
            >
              {result.fixed_code}
            </SyntaxHighlighter>
          </motion.div>
        )}

        {activeTab === "suggestions" && (
          <motion.div
            className="suggestions-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {result.suggestions.map((s, i) => (
              <motion.div
                key={i}
                className="suggestion-item"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="suggestion-num">{i + 1}</span>
                <p>{s}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
