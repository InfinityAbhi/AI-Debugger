import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import ParticleBackground from "../components/ParticleBackground";

const features = [
  {
    icon: "&#x26A1;",
    title: "Instant Analysis",
    desc: "Paste your code and get AI-powered bug detection in seconds. No setup, no config.",
  },
  {
    icon: "&#x1F310;",
    title: "8+ Languages",
    desc: "Python, JavaScript, TypeScript, Java, C++, C, Go, Rust — all supported out of the box.",
  },
  {
    icon: "&#x1F9E0;",
    title: "Smart Fixes",
    desc: "Get corrected code with clear explanations of what went wrong and why.",
  },
  {
    icon: "&#x1F525;",
    title: "Brutal Mode",
    desc: "Enable savage code roasts. Your code gets fixed AND roasted. Not for the faint-hearted.",
  },
  {
    icon: "&#x1F3AF;",
    title: "Interview Mode",
    desc: "Get feedback as if from a FAANG interviewer. Know exactly how your code would score.",
  },
  {
    icon: "&#x1F680;",
    title: "Gemini Powered",
    desc: "Built on Google's Gemini 2.5 Flash — fast, accurate, and cutting-edge AI.",
  },
];

const codeExample = `def fibonacci(n):
    if n <= 0:
        return n  # Bug: should handle 0 and 1
    fib = [0, 1]
    for i in range(2, n):  # Bug: off by one
        fib.append(fib[i-1] + fib[i-2])
    return fib[n]  # Bug: index out of range`;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <ParticleBackground />
      <Navbar />

      {/* Hero */}
      <section className="hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Powered by Gemini 2.5 Flash
          </motion.div>
          <h1 className="hero-title">
            Debug Code with
            <span className="gradient-text"> AI Precision</span>
          </h1>
          <p className="hero-subtitle">
            Paste your buggy code. Get instant explanations, fixes, and
            suggestions — powered by Google's most advanced AI.
          </p>
          <div className="hero-actions">
            <motion.button
              className="btn-primary"
              onClick={() => navigate("/debug")}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Debugging
              <span className="btn-arrow">&rarr;</span>
            </motion.button>
            <motion.a
              className="btn-secondary"
              href="https://github.com/InfinityAbhi/AI-Debugger"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View on GitHub
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="hero-code-window"
          initial={{ opacity: 0, y: 50, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          <div className="code-window-header">
            <div className="window-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="window-title">buggy_code.py</span>
          </div>
          <pre className="code-window-body">
            <code>{codeExample}</code>
          </pre>
          <div className="code-window-glow" />
        </motion.div>
      </section>

      {/* Features */}
      <section className="features-section" id="features">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>
            Everything you need to
            <span className="gradient-text"> squash bugs</span>
          </h2>
          <p>
            A complete AI debugging toolkit designed for speed, clarity, and a
            touch of personality.
          </p>
        </motion.div>

        <motion.div
          className="features-grid"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="feature-card"
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              <span
                className="feature-icon"
                dangerouslySetInnerHTML={{ __html: f.icon }}
              />
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="how-section">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>
            How it <span className="gradient-text">works</span>
          </h2>
          <p>Three simple steps to bug-free code.</p>
        </motion.div>

        <div className="steps">
          {[
            {
              num: "01",
              title: "Paste Your Code",
              desc: "Drop your buggy code into the editor. Select your language and feedback mode.",
            },
            {
              num: "02",
              title: "AI Analyzes",
              desc: "Gemini AI scans your code for bugs, anti-patterns, and potential issues.",
            },
            {
              num: "03",
              title: "Get Results",
              desc: "Receive a clear explanation, fixed code, and actionable suggestions.",
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              className="step-card"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <span className="step-num">{step.num}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <motion.div
          className="cta-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to debug smarter?</h2>
          <p>Stop guessing. Let AI find and fix your bugs in seconds.</p>
          <motion.button
            className="btn-primary btn-lg"
            onClick={() => navigate("/debug")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Launch Debugger &rarr;
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>
            Built with React, FastAPI & Gemini AI &mdash;{" "}
            <a
              href="https://github.com/InfinityAbhi/AI-Debugger"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
