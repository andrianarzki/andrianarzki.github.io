import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Terminal,
  Database,
  Layout,
  Server,
  Code,
  Menu,
  X,
  ArrowLeft,
  User,
  Layers,
  Folder,
} from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about", id: "01", icon: User },
    { name: "Stack", href: "#stack", id: "02", icon: Layers },
    { name: "Projects", href: "#projects", id: "03", icon: Folder },
    { name: "Contact", href: "#contact", id: "04", icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 font-sans overflow-x-hidden relative">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled || isMenuOpen
            ? "bg-slate-950/80 backdrop-blur-md border-slate-800/50 py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link
            to="/"
            className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center gap-2"
          >
            AR<span className="text-slate-200">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-400 hover:text-cyan-400 transition-colors"
              >
                <span className="text-cyan-500/80 mr-1">{link.id}.</span>
                {link.name}
              </a>
            ))}
            <Link
              to="/"
              className="ml-4 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-950/30 transition-all flex items-center gap-2 text-sm"
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-full border transition-all ${
              isMenuOpen
                ? "bg-slate-800 text-white border-slate-700"
                : "bg-slate-900/50 text-slate-400 border-slate-800"
            }`}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/50"
            >
              <div className="p-4 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-900/50 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-slate-900 text-cyan-500 group-hover:bg-cyan-950 group-hover:text-cyan-400 transition-colors">
                      <link.icon size={18} />
                    </div>
                    <div>
                      <span className="block text-xs text-slate-500 font-mono mb-0.5">
                        {link.id}.
                      </span>
                      <span className="text-sm font-bold text-slate-300 group-hover:text-white">
                        {link.name}
                      </span>
                    </div>
                  </a>
                ))}
                <div className="h-px bg-slate-800/50 my-2" />
                <Link
                  to="/"
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-900/50 transition-colors text-slate-400 hover:text-white"
                >
                  <ArrowLeft size={18} />
                  <span className="font-medium">Back to Card</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="space-y-24">
          {/* Hero Section */}
          <section className="min-h-[80vh] flex flex-col justify-center items-start pt-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-4xl"
            >
              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-2 text-cyan-400 mb-4 font-mono"
              >
                <Terminal size={20} />
                <span>Hello, World! I'm</span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl sm:text-7xl font-bold text-white mb-6 tracking-tight"
              >
                {profile.name}
              </motion.h1>

              <motion.h2
                variants={fadeInUp}
                className="text-3xl sm:text-5xl font-bold text-slate-400 mb-8"
              >
                {profile.title}
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed"
              >
                {profile.about.summary}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-all flex items-center gap-2 group"
                >
                  View Projects
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </a>
                <a
                  href={profile.socials.email}
                  className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-all border border-slate-700"
                >
                  Contact Me
                </a>
              </motion.div>
            </motion.div>
          </section>

          {/* About Section */}
          <section id="about">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
                <span className="text-cyan-400">01.</span> About Me
              </h2>

              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                  <p>
                    I'm a passionate developer who believes that{" "}
                    <span className="text-cyan-400 font-semibold">
                      good software is built with clarity, not shortcuts
                    </span>
                    .
                  </p>
                  <ul className="space-y-3">
                    {profile.about.details.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-cyan-400 mt-1">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-cyan-500/20 rounded-xl transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
                  <div className="relative bg-slate-800 p-1 rounded-xl border border-slate-700 overflow-hidden">
                    {/* Using a placeholder or the github avatar if available via API, for now a gradient placeholder */}
                    <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-slate-600">
                      <Code size={64} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Tech Stack */}
          <section id="stack">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
                <span className="text-cyan-400">02.</span> Tech Stack
              </h2>

              <div className="grid gap-8">
                <div className="glass-panel p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                    <Server className="text-cyan-400" size={20} /> Backend
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <img
                      src={`https://skillicons.dev/icons?i=${profile.techStack.backend.map((t) => t.icon).join(",")}&theme=dark`}
                      alt="Backend Stack"
                    />
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                    <Layout className="text-cyan-400" size={20} /> Frontend
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <img
                      src={`https://skillicons.dev/icons?i=${profile.techStack.frontend.map((t) => t.icon).join(",")}&theme=dark`}
                      alt="Frontend Stack"
                    />
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                    <Database className="text-cyan-400" size={20} /> Tools
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    <img
                      src={`https://skillicons.dev/icons?i=${profile.techStack.tools.map((t) => t.icon).join(",")}&theme=dark`}
                      alt="Tools Stack"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Projects */}
          <section id="projects">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
                <span className="text-cyan-400">03.</span> Projects
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {profile.projects.map((project, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="glass-card p-8 rounded-xl group"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-cyan-500/10 rounded-lg text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                        <Database size={24} />
                      </div>
                      <div className="flex gap-4 text-slate-400">
                        <Github
                          size={20}
                          className="hover:text-white cursor-pointer"
                        />
                        <ExternalLink
                          size={20}
                          className="hover:text-white cursor-pointer"
                        />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 mb-6 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs font-mono text-cyan-400 bg-cyan-900/20 px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Contact */}
          <section id="contact" className="pb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-12 rounded-2xl text-center max-w-3xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-white mb-6">
                Get In Touch
              </h2>
              <p className="text-slate-400 text-lg mb-8">
                I'm currently looking for new opportunities. Whether you have a
                question or just want to say hi, my inbox is always open!
              </p>
              <a
                href={profile.socials.email}
                className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-all"
              >
                <Mail size={20} />
                Say Hello
              </a>

              <div className="flex justify-center gap-6 mt-12">
                <a
                  href={profile.socials.github}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <Github size={24} />
                </a>
                <a
                  href={profile.socials.linkedin}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href={profile.socials.instagram}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <Instagram size={24} />
                </a>
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-slate-600 text-sm mt-20 border-t border-slate-800/30">
        <p>
          © {new Date().getFullYear()} Andriana Rizki. Built with React &
          Tailwind.
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
