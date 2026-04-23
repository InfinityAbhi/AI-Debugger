import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div
        className="nav-logo"
        onClick={() => navigate("/")}
        role="button"
        tabIndex={0}
      >
        <span className="nav-logo-icon">&#x1F41B;</span>
        <span className="nav-logo-text">AI Debugger</span>
      </div>

      <div className="nav-links">
        {isHome && (
          <a href="#features" className="nav-link">
            Features
          </a>
        )}
        <a
          href="https://github.com/InfinityAbhi/AI-Debugger"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link"
        >
          GitHub
        </a>
        {isHome ? (
          <motion.button
            className="nav-cta"
            onClick={() => navigate("/debug")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Open Debugger
          </motion.button>
        ) : (
          <motion.button
            className="nav-cta nav-cta-outline"
            onClick={() => navigate("/")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Home
          </motion.button>
        )}
      </div>
    </motion.nav>
  );
}
