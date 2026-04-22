import { useState } from "react";
import "./App.css";
import CodeInput from "./components/CodeInput";
import DebugOutput from "./components/DebugOutput";
import Header from "./components/Header";

export interface DebugResult {
  explanation: string;
  fixed_code: string;
  suggestions: string[];
}

function App() {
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
    <div className="app">
      <Header />
      <div className="container">
        <div className="input-section">
          <CodeInput
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            mode={mode}
            setMode={setMode}
            onDebug={handleDebug}
            loading={loading}
          />
        </div>
        <div className="output-section">
          <DebugOutput result={result} error={error} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default App;
