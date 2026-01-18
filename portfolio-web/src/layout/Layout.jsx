import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, User, Github, ArrowLeft } from "lucide-react";

const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 font-sans overflow-x-hidden">
      {/* Background Gradient Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-slate-950/50 border-b border-slate-800/50">
        <Link
          to="/"
          className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          AR.
        </Link>
        <div className="flex gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-transparent hover:border-slate-700"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Back to Card</span>
          </Link>
          <a
            href="https://github.com/andrianarzki"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-transparent hover:border-slate-700"
          >
            <Github size={18} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </nav>

      <main className="relative z-10 pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {children}
      </main>

      <footer className="relative z-10 py-6 text-center text-slate-600 text-sm">
        <p>
          © {new Date().getFullYear()} Andriana Rizki. Built with React &
          Tailwind.
        </p>
      </footer>
    </div>
  );
};

export default Layout;
