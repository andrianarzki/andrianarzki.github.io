import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "../data/profile";
import {
  Check,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Play,
  SkipForward,
  SkipBack,
  Disc,
  ArrowRight,
  Terminal,
  Home,
  Users,
  Music,
  Maximize2,
  X,
  Mic2,
  Pause,
  Menu,
} from "lucide-react";
import { Link } from "react-router-dom";

const CardPage = () => {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState(new Date());
  const [isPlayerExpanded, setIsPlayerExpanded] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [currentPlaylist, setCurrentPlaylist] = useState(
    profile.socials.spotify || null,
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSpotifyReady, setIsSpotifyReady] = useState(false);
  const spotifyEmbedRef = useRef(null);
  const spotifyControllerRef = useRef(null);
  const spotifyIframeApiPromiseRef = useRef(null);
  const pendingActionRef = useRef(null);

  const toSpotifyUri = (value) => {
    if (!value) return null;
    if (value.startsWith("spotify:")) return value;
    const match = value.match(
      /open\.spotify\.com\/(?:embed\/)?(playlist|album|track|episode|show|artist)\/([a-zA-Z0-9]+)/,
    );
    if (!match) return null;
    return `spotify:${match[1]}:${match[2]}`;
  };

  const getSpotifyIframeApi = () => {
    if (spotifyIframeApiPromiseRef.current)
      return spotifyIframeApiPromiseRef.current;

    spotifyIframeApiPromiseRef.current = new Promise((resolve, reject) => {
      if (window?.SpotifyIframeApi) {
        resolve(window.SpotifyIframeApi);
        return;
      }

      const existing = document.querySelector(
        'script[src="https://open.spotify.com/embed/iframe-api/v1"]',
      );

      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.SpotifyIframeApi = IFrameAPI;
        resolve(IFrameAPI);
      };

      if (!existing) {
        const script = document.createElement("script");
        script.src = "https://open.spotify.com/embed/iframe-api/v1";
        script.async = true;
        script.onerror = () =>
          reject(new Error("Failed to load Spotify iFrame API"));
        document.body.appendChild(script);
      }
    });

    return spotifyIframeApiPromiseRef.current;
  };

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const element = spotifyEmbedRef.current;
    const initialUri =
      toSpotifyUri(currentPlaylist) || toSpotifyUri(profile.socials.spotify);

    if (!element || !initialUri) return;

    let cancelled = false;
    setIsSpotifyReady(false);
    spotifyControllerRef.current = null;
    element.innerHTML = "";

    const height = isPlayerExpanded ? 352 : 152;

    getSpotifyIframeApi()
      .then((IFrameAPI) => {
        if (cancelled) return;

        const options = {
          uri: initialUri,
          width: "100%",
          height,
          theme: "dark",
        };

        IFrameAPI.createController(element, options, (EmbedController) => {
          if (cancelled) return;

          spotifyControllerRef.current = EmbedController;
          setIsSpotifyReady(true);

          EmbedController.addListener("playback_update", (e) => {
            const paused = e?.data?.isPaused;
            if (typeof paused === "boolean") {
              setIsPlaying(!paused);
            }
          });

          if (isPlaying) {
            EmbedController.play();
          }

          const pending = pendingActionRef.current;
          if (pending) {
            pendingActionRef.current = null;
            if (pending.uri && pending.uri !== initialUri) {
              EmbedController.loadUri(pending.uri);
            }
            if (pending.shouldPlay) {
              EmbedController.play();
            } else if (pending.shouldPause) {
              EmbedController.pause();
            }
          }
        });
      })
      .catch(() => {
        if (!cancelled) setIsSpotifyReady(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isPlayerExpanded]);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.socials.email.replace("mailto:", ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-300 font-mono p-4 sm:p-8 flex flex-col relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent opacity-50" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent opacity-50" />
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-cyan-900/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-64 h-64 bg-purple-900/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[1000px] border border-slate-800/50 rounded-2xl bg-[#0e0e11]/80 backdrop-blur-sm p-2 shadow-2xl relative z-10 my-auto mx-auto"
      >
        {/* Custom Navbar for Card */}
        <div className="flex flex-nowrap justify-between items-center px-4 py-3 border-b border-slate-800/50 mb-2 gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>online</span>
            <span className="mx-2">|</span>
            <span>
              {time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="relative flex gap-2 text-xs w-auto justify-end">
            {/* Desktop Tabs */}
            <div className="hidden sm:flex gap-2">
              {["home", "social", "music"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full capitalize transition-all duration-300 border text-[10px] sm:text-xs ${
                    activeTab === tab
                      ? "bg-slate-800 text-white shadow-[0_0_10px_rgba(34,211,238,0.1)] border-slate-700"
                      : "text-slate-500 hover:text-cyan-400 border-transparent hover:bg-slate-900/50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`sm:hidden p-2 rounded-full border transition-all ${
                isMenuOpen
                  ? "bg-slate-800 text-white border-slate-700 shadow-[0_0_10px_rgba(34,211,238,0.1)]"
                  : "bg-slate-900/50 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
              }`}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown (Expanded) */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="sm:hidden overflow-hidden bg-[#0e0e11]/95 border-b border-slate-800/50 mb-2"
            >
              <div className="p-4 space-y-2">
                {[
                  { id: "01", name: "home", icon: Home },
                  { id: "02", name: "social", icon: Users },
                  { id: "03", name: "music", icon: Music },
                ].map((tab) => (
                  <button
                    key={tab.name}
                    onClick={() => {
                      setActiveTab(tab.name);
                      setIsMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 p-3 rounded-xl transition-colors group ${
                      activeTab === tab.name
                        ? "bg-slate-800/80 border border-slate-700/50"
                        : "hover:bg-slate-900/50 border border-transparent"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg transition-colors ${
                        activeTab === tab.name
                          ? "bg-slate-900 text-cyan-400"
                          : "bg-slate-900/50 text-slate-500 group-hover:text-cyan-400 group-hover:bg-slate-900"
                      }`}
                    >
                      <tab.icon size={18} />
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] text-slate-500 font-mono mb-0.5">
                        {tab.id}.
                      </span>
                      <span
                        className={`text-sm font-bold capitalize ${
                          activeTab === tab.name
                            ? "text-cyan-100"
                            : "text-slate-400 group-hover:text-white"
                        }`}
                      >
                        {tab.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
          {/* Left Column: Profile & Actions */}
          <div className="space-y-6">
            {/* Profile Header */}
            <div className="flex flex-col items-center sm:items-start gap-4">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full border-2 border-slate-700/50 overflow-hidden bg-slate-800 relative z-10">
                  {/* Avatar Placeholder */}
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-2xl font-bold text-slate-600 group-hover:text-cyan-400 transition-colors">
                    {profile.name.charAt(0)}
                  </div>
                </div>
                <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all opacity-50" />
              </div>

              <div className="text-center sm:text-left w-full">
                <h1 className="text-2xl font-bold text-white glow-text mb-1">
                  hi, i'm {profile.name.split(" ")[0].toLowerCase()}{" "}
                  <span className="text-cyan-400">✦</span>
                </h1>
                <p className="text-xs text-slate-500 mb-4">
                  backend dev • clean code enthusiast
                </p>

                <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[10px] text-slate-400">
                  <Terminal size={10} />
                  <span>working on portfolio v1</span>
                </div>
              </div>
            </div>

            {/* Actions: Navigation & Contacts */}
            <div className="space-y-3">
              {/* Main CTA: Enter Portfolio */}
              <Link
                to="/portfolio"
                className="w-full flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/20 hover:border-cyan-500/40 hover:bg-cyan-900/30 rounded-xl group transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                  <span className="text-xs font-bold text-cyan-100 group-hover:text-white tracking-wide">
                    Enter Portfolio
                  </span>
                </div>
                <ArrowRight
                  size={14}
                  className="text-cyan-400 group-hover:translate-x-1 transition-transform"
                />
              </Link>

              {/* Secondary Actions */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={copyEmail}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg text-xs transition-all text-slate-400 hover:text-white group"
                >
                  {copied ? (
                    <Check size={12} className="text-emerald-400" />
                  ) : (
                    <Mail
                      size={12}
                      className="group-hover:text-cyan-400 transition-colors"
                    />
                  )}
                  <span>{copied ? "copied!" : "email"}</span>
                </button>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg text-xs transition-all text-slate-400 hover:text-white group"
                >
                  <Github
                    size={12}
                    className="group-hover:text-cyan-400 transition-colors"
                  />
                  <span>github</span>
                </a>
              </div>
            </div>

            {/* Spotify Player */}
            <div
              className={`relative group transition-all duration-500 ease-in-out ${isPlayerExpanded ? "static" : ""}`}
              id="music"
            >
              {/* Floating Music Badge (Only visible when collapsed and playing) */}
              {!isPlayerExpanded && currentPlaylist && isPlaying && (
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-4 -right-2 z-20 flex items-center gap-2 bg-slate-900 rounded-full px-3 py-1.5 border border-slate-800 shadow-[0_0_15px_rgba(34,211,238,0.2)] cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => setIsPlayerExpanded(true)}
                >
                  <Mic2 size={12} className="text-cyan-400" />
                  <div className="flex items-end gap-0.5 h-3">
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [3, 10, 3] }}
                        transition={{
                          duration: 0.5 + Math.random() * 0.3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.1,
                        }}
                        className="w-0.5 bg-cyan-400 rounded-full"
                      />
                    ))}
                  </div>
                  <Maximize2 size={10} className="text-slate-500 ml-1" />
                </motion.div>
              )}

              {/* The Player Container */}
              <div
                className={`
                  transition-all duration-500 ease-in-out
                  ${
                    isPlayerExpanded
                      ? "absolute top-0 left-0 right-0 sm:inset-0 z-50 h-fit sm:h-full bg-[#0e0e11]/95 backdrop-blur-xl p-6 pt-24 pb-8 sm:p-8 flex flex-col justify-start sm:justify-center items-center rounded-2xl border border-slate-800 shadow-2xl"
                      : "relative p-0 overflow-hidden rounded-xl border border-slate-800/50 bg-slate-900/30 hover:border-cyan-500/30 hover:shadow-[0_0_20px_rgba(8,145,178,0.1)]"
                  }
                `}
              >
                {/* Close Button (Only visible when expanded) */}
                {isPlayerExpanded && (
                  <div className="absolute top-5 right-5 z-20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPlayerExpanded(false);
                      }}
                      className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
                    >
                      <X size={24} />
                    </button>
                  </div>
                )}

                {/* Ambient Glow (Collapsed only) */}
                {!isPlayerExpanded && (
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                )}

                {/* Expanded Header */}
                {isPlayerExpanded && (
                  <div className="w-full flex items-center justify-center gap-2 text-slate-400 mb-6 sm:mb-8">
                    <Music size={16} className="text-cyan-400" />
                    <span className="text-sm font-bold tracking-wide">
                      NOW PLAYING
                    </span>
                  </div>
                )}

                <div
                  style={{ borderRadius: "12px" }}
                  className={`transition-all duration-500 overflow-hidden ${
                    isPlayerExpanded
                      ? "opacity-100 shadow-lg"
                      : "opacity-90 hover:opacity-100 relative z-10"
                  }`}
                >
                  <div ref={spotifyEmbedRef} />
                </div>
              </div>

              {/* Placeholder to prevent layout shift when absolute */}
              {isPlayerExpanded && <div className="h-[152px] w-full" />}
            </div>
          </div>

          {/* Right Column: Dynamic Content */}
          <div className="relative min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === "home" && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4 h-full flex flex-col"
                >
                  {/* About Box - Expanded */}
                  <div className="p-6 bg-slate-900/30 border border-slate-800/50 rounded-xl hover:border-slate-700 transition-colors flex-grow">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Terminal size={12} />
                      about me
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                      {profile.about.summary}
                    </p>
                    <div className="p-4 bg-slate-950/50 rounded-lg border border-slate-800/50">
                      <p className="text-xs text-slate-400 italic">
                        "{profile.about.quote}"
                      </p>
                    </div>
                  </div>

                  {/* Stack & Connect Compact Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 bg-slate-900/30 border border-slate-800/50 rounded-xl hover:border-slate-700 transition-colors">
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                        stack
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {profile.techStack.backend
                          .slice(0, 4)
                          .concat(profile.techStack.frontend.slice(0, 3))
                          .map((tech) => (
                            <span
                              key={tech.name}
                              className="px-2 py-1 bg-slate-800 rounded text-[10px] text-slate-300 border border-slate-700/50"
                            >
                              {tech.name.toLowerCase()}
                            </span>
                          ))}
                        <span className="px-2 py-1 bg-slate-800/50 rounded text-[10px] text-slate-500 border border-slate-700/30">
                          +more
                        </span>
                      </div>
                    </div>

                    <div className="p-5 bg-slate-900/30 border border-slate-800/50 rounded-xl hover:border-slate-700 transition-colors flex flex-col justify-center">
                      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                        quick links
                      </h3>
                      <div className="space-y-2">
                        <a
                          href={profile.socials.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between text-xs text-slate-400 hover:text-white group"
                        >
                          <span>linkedin</span>
                          <ArrowRight
                            size={10}
                            className="-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all"
                          />
                        </a>
                        <a
                          href={profile.socials.instagram}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between text-xs text-slate-400 hover:text-white group"
                        >
                          <span>instagram</span>
                          <ArrowRight
                            size={10}
                            className="-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "social" && (
                <motion.div
                  key="social"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {[
                    {
                      name: "LinkedIn",
                      icon: Linkedin,
                      url: profile.socials.linkedin,
                      handle: "andriana-rizki",
                      color: "text-blue-400",
                    },
                    {
                      name: "GitHub",
                      icon: Github,
                      url: profile.socials.github,
                      handle: "andrianarzki",
                      color: "text-slate-200",
                    },
                    {
                      name: "Instagram",
                      icon: Instagram,
                      url: profile.socials.instagram,
                      handle: "@andrianarzki",
                      color: "text-pink-400",
                    },
                    {
                      name: "Email",
                      icon: Mail,
                      url: profile.socials.email,
                      handle: "andrianarizki...",
                      color: "text-emerald-400",
                    },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-6 bg-slate-900/30 border border-slate-800/50 rounded-xl hover:border-slate-700 hover:bg-slate-900/50 transition-all group flex flex-col items-center justify-center gap-3 text-center"
                    >
                      <div className="p-3 bg-slate-950 rounded-full border border-slate-800 group-hover:scale-110 transition-transform shadow-lg">
                        <social.icon size={24} className={social.color} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">
                          {social.name}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {social.handle}
                        </p>
                      </div>
                      <div className="mt-2 text-[10px] text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                        <span>Connect</span>
                        <ArrowRight size={8} />
                      </div>
                    </a>
                  ))}
                </motion.div>
              )}

              {activeTab === "music" && (
                <motion.div
                  key="music"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 gap-4"
                >
                  {profile.playlists?.map((playlist, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-xl border transition-all flex items-center gap-4 group ${
                        currentPlaylist === playlist.url
                          ? "bg-slate-800/50 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
                          : "bg-slate-900/30 border-slate-800/50 hover:border-slate-700 hover:bg-slate-900/50"
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-lg bg-gradient-to-br ${playlist.color || "from-slate-700 to-slate-800"} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}
                      >
                        <Disc size={20} className="text-white/80" />
                      </div>
                      <div className="flex-1">
                        <h4
                          className={`text-sm font-bold ${
                            currentPlaylist === playlist.url
                              ? "text-cyan-400"
                              : "text-white group-hover:text-cyan-400 transition-colors"
                          }`}
                        >
                          {playlist.title}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {playlist.description}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const uri = toSpotifyUri(playlist.url);
                          if (!uri) return;

                          const controller = spotifyControllerRef.current;
                          const isSamePlaylist =
                            currentPlaylist === playlist.url;

                          if (!isSamePlaylist) {
                            setCurrentPlaylist(playlist.url);
                          }

                          if (!controller || !isSpotifyReady) {
                            pendingActionRef.current = {
                              uri,
                              shouldPlay: true,
                            };
                            setIsPlaying(true);
                            return;
                          }

                          if (!isSamePlaylist) {
                            controller.loadUri(uri);
                            controller.play();
                            setIsPlaying(true);
                            return;
                          }

                          if (isPlaying) {
                            controller.pause();
                            setIsPlaying(false);
                            return;
                          }

                          controller.play();
                          setIsPlaying(true);
                        }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all border ${
                          currentPlaylist === playlist.url
                            ? "bg-cyan-500 border-cyan-400 text-slate-900 shadow-[0_0_15px_rgba(34,211,238,0.5)] scale-105"
                            : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white hover:border-slate-600"
                        }`}
                      >
                        {currentPlaylist === playlist.url && isPlaying ? (
                          <Pause
                            size={16}
                            className="text-slate-900 fill-slate-900"
                          />
                        ) : (
                          <Play size={16} className="ml-1" />
                        )}
                      </button>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 pt-3 border-t border-slate-800/50 px-6 pb-2 flex justify-between items-center text-[10px] text-slate-600">
          <span>© 2026 {profile.name.toLowerCase()}</span>
          <span>running v1.0.0</span>
        </div>
      </motion.div>
    </div>
  );
};

export default CardPage;
