import {
  FaStar, FaReact, FaDatabase, FaLayerGroup, FaJs, FaCode, FaMobileAlt, FaDesktop
} from 'react-icons/fa';
import {
  SiMongodb, SiDotnet, SiTypescript, SiJavascript, SiTailwindcss, SiGithub
} from 'react-icons/si';
import {
  HiOutlineExternalLink, HiOutlineGlobe, HiOutlineTerminal,
  HiOutlineDeviceTablet, HiOutlineBookOpen, HiOutlinePuzzle,
  HiOutlineDuplicate, HiOutlineServer, HiOutlinePencil,
  HiOutlineSun, HiOutlineClipboardList, HiOutlineCurrencyDollar,
  HiOutlineUserGroup, HiOutlineViewGrid, HiOutlineArrowCircleUp,
  HiOutlineHand, HiOutlineX, HiOutlineShoppingBag, HiOutlineCube,
  HiOutlineSearch, HiOutlineDeviceMobile, HiOutlineDesktopComputer,
  HiOutlineShieldCheck, HiOutlineMusicNote, HiOutlineDocumentText,
  HiOutlineMail
} from 'react-icons/hi';
import { IoGameControllerOutline } from 'react-icons/io5';
import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CURATED_PROJECTS,
  GITHUB_REPOS_API,
  mergeGitHubRepos,
} from '../../data/githubProjects';

const ICON_MAP = {
  users: <HiOutlineUserGroup />,
  sun: <HiOutlineSun />,
  bag: <HiOutlineShoppingBag />,
  clipboard: <HiOutlineClipboardList />,
  cube: <HiOutlineCube />,
  dollar: <HiOutlineCurrencyDollar />,
  book: <HiOutlineBookOpen />,
  globe: <HiOutlineGlobe />,
  puzzle: <HiOutlinePuzzle />,
  duplicate: <HiOutlineDuplicate />,
  server: <HiOutlineServer />,
  tablet: <HiOutlineDeviceTablet />,
  hand: <HiOutlineHand />,
  pencil: <HiOutlinePencil />,
  x: <HiOutlineX />,
  grid: <HiOutlineViewGrid />,
  up: <HiOutlineArrowCircleUp />,
  terminal: <HiOutlineTerminal />,
  code: <FaCode />,
  mobile: <HiOutlineDeviceMobile />,
  desktop: <HiOutlineDesktopComputer />,
  game: <IoGameControllerOutline />,
  shield: <HiOutlineShieldCheck />,
  music: <HiOutlineMusicNote />,
  pdf: <HiOutlineDocumentText />,
  mail: <HiOutlineMail />,
};

const getProjectIcon = (proj) => ICON_MAP[proj.iconKey] || <FaCode />;

const FILTERS = [
  { name: 'All', icon: <FaLayerGroup /> },
  { name: 'Featured', icon: <FaStar /> },
  { name: 'Full Stack', icon: <FaDatabase /> },
  { name: 'MERN', icon: <SiMongodb /> },
  { name: 'React.js', icon: <FaReact /> },
  { name: '.NET', icon: <SiDotnet /> },
  { name: 'Mobile', icon: <FaMobileAlt /> },
  { name: 'Desktop / Systems', icon: <FaDesktop /> },
  { name: 'TypeScript', icon: <SiTypescript /> },
  { name: 'JavaScript', icon: <SiJavascript /> },
  { name: 'Games', icon: <IoGameControllerOutline /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
  { name: 'Vanilla JS', icon: <FaJs /> },
];

const GITHUB_CACHE_KEY = 'gh_repos_cache_v1';
const GITHUB_CACHE_TTL_MS = 15 * 60 * 1000;

const match = (p, f) => {
  const tech = (p.tech || []).map((t) => (t || '').toLowerCase().trim());
  const title = (p.title || '').toLowerCase();
  const desc = (p.desc || '').toLowerCase();

  if (f === 'All') return true;
  if (f === 'Featured') return Boolean(p.featured);
  if (f === 'MERN') {
    return tech.includes('mongodb') || title.includes('mern') || desc.includes('mern');
  }
  if (f === 'Full Stack') {
    return (
      tech.includes('mongodb') ||
      tech.includes('sql server') ||
      tech.includes('node.js') ||
      tech.includes('express') ||
      tech.includes('express.js') ||
      tech.includes('asp.net core') ||
      tech.includes('asp.net') ||
      tech.includes('dot net') ||
      tech.includes('c#') ||
      tech.includes('mysql') ||
      tech.includes('php') ||
      tech.includes('smtp') ||
      title.includes('mern') ||
      title.includes('full stack') ||
      title.includes('crm')
    );
  }
  if (f === 'React.js') {
    return tech.includes('react.js') || tech.includes('react') || tech.includes('reactjs') || title.includes('react');
  }
  if (f === '.NET') {
    return (
      tech.includes('c#') ||
      tech.includes('asp.net core') ||
      tech.includes('asp .net core') ||
      tech.includes('asp.net') ||
      tech.includes('asp .net') ||
      tech.includes('dot net') ||
      tech.includes('.net 8') ||
      tech.includes('wpf') ||
      tech.includes('mvc') ||
      tech.includes('ms sql server') ||
      tech.includes('entity framework') ||
      title.includes('asp.net') ||
      title.includes('.net')
    );
  }
  if (f === 'Mobile') {
    return (
      tech.includes('kotlin') ||
      tech.includes('android') ||
      tech.includes('flutter') ||
      tech.includes('dart') ||
      tech.includes('mobile') ||
      title.includes('android') ||
      title.includes('flutter')
    );
  }
  if (f === 'Desktop / Systems') {
    return (
      tech.includes('rust') ||
      tech.includes('python') ||
      tech.includes('powershell') ||
      tech.includes('wpf') ||
      tech.includes('mvvm') ||
      tech.includes('electron') ||
      tech.includes('windows') ||
      tech.includes('windows com') ||
      tech.includes('windows core audio') ||
      tech.includes('core audio') ||
      tech.includes('desktop') ||
      tech.includes('egui') ||
      tech.includes('adb') ||
      title.includes('windows') ||
      title.includes('debloat') ||
      title.includes('apkstart') ||
      title.includes('hibernation')
    );
  }
  if (f === 'TypeScript') return tech.includes('typescript') || tech.includes('ts');
  if (f === 'JavaScript') return tech.includes('javascript') || tech.includes('js');
  if (f === 'Games') {
    const keywords = [
      'game', 'racing', 'tetris', 'tic-tac-toe', 'scissors',
      'matching', 'snake', 'ludo', 'rush', 'apex', 'fighter', 'pool', 'solara'
    ];
    return (
      tech.includes('games') ||
      tech.includes('unity') ||
      tech.includes('three.js') ||
      tech.includes('webgl 2') ||
      keywords.some((kw) => title.includes(kw) || desc.includes(kw))
    );
  }
  if (f === 'Tailwind CSS') return tech.includes('tailwind css') || tech.includes('tailwind');
  if (f === 'Vanilla JS') {
    return (
      (tech.includes('javascript') || tech.includes('html') || tech.includes('css')) &&
      !tech.includes('react.js') &&
      !tech.includes('react') &&
      !tech.includes('reactjs') &&
      !tech.includes('typescript') &&
      !tech.includes('node.js') &&
      !tech.includes('c#') &&
      !tech.includes('asp.net core') &&
      !tech.includes('kotlin') &&
      !tech.includes('flutter') &&
      !tech.includes('python') &&
      !tech.includes('rust') &&
      !tech.includes('electron')
    );
  }

  return tech.includes(f.toLowerCase());
};

const Projects = () => {
  const [projects, setProjects] = useState(CURATED_PROJECTS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(8);

  useEffect(() => {
    const controller = new AbortController();

    const syncFromGitHub = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(GITHUB_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached && Date.now() - cached.timestamp < GITHUB_CACHE_TTL_MS && Array.isArray(cached.repos)) {
            setProjects(mergeGitHubRepos(CURATED_PROJECTS, cached.repos));
            return;
          }
        }
      } catch {
        // Ignore storage access errors
      }

      try {
        const res = await fetch(GITHUB_REPOS_API, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) return;

        try {
          sessionStorage.setItem(
            GITHUB_CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), repos: data })
          );
        } catch {
          // Ignore storage quota errors
        }

        setProjects(mergeGitHubRepos(CURATED_PROJECTS, data));
      } catch {
        // Silently keep curated 83-repository catalog if offline or rate-limited
      }
    };

    syncFromGitHub();
    return () => controller.abort();
  }, []);

  // Pre-calculate project counts per filter
  const filterCounts = useMemo(() => {
    const counts = {};
    FILTERS.forEach((f) => {
      counts[f.name] = projects.filter((p) => match(p, f.name)).length;
    });
    return counts;
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = match(p, filter);
      if (!matchesCategory) return false;
      if (!q) return true;
      const titleMatch = (p.title || '').toLowerCase().includes(q);
      const descMatch = (p.desc || '').toLowerCase().includes(q);
      const techMatch = (p.tech || []).some((t) => (t || '').toLowerCase().includes(q));
      return titleMatch || descMatch || techMatch;
    });
  }, [projects, filter, search]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const loadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  const resetFilters = () => {
    setFilter('All');
    setSearch('');
    setVisibleCount(8);
  };

  return (
    <section className="projects" id="projects">
      <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        Featured Projects
      </motion.h2>

      {/* Projects Count & Statistics Header */}
      <div className="projects-header-info">
        <span className="projects-stat-badge">
          <FaLayerGroup /> <strong>{projects.length}</strong> Total Projects
        </span>
        <span className="projects-stat-badge projects-stat-badge--active">
          Showing <strong>{displayed.length}</strong> of <strong>{filtered.length}</strong> {filter === 'All' && !search ? 'Projects' : 'Results'}
        </span>
      </div>

      {/* Search Input for Projects */}
      <div className="projects-search-wrap">
        <HiOutlineSearch className="projects-search-icon" />
        <input
          type="text"
          className="projects-search-input"
          placeholder="Search projects by title, tech (e.g. React, Kotlin, Rust, C#, MERN)..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setVisibleCount(8);
          }}
          aria-label="Search projects"
        />
        {search && (
          <button
            type="button"
            className="projects-search-clear"
            onClick={() => setSearch('')}
            aria-label="Clear search"
          >
            <HiOutlineX />
          </button>
        )}
      </div>

      {/* Filter Tabs with Live Project Counts */}
      <div className="filter-container">
        {FILTERS.map((f) => {
          const count = filterCounts[f.name] || 0;
          return (
            <motion.button
              key={f.name}
              className={`filter-btn${filter === f.name ? ' active' : ''}`}
              onClick={() => {
                setFilter(f.name);
                setVisibleCount(8);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="filter-icon">{f.icon}</span>
              <span>{f.name}</span>
              <span className="filter-count">{count}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="projects-empty">
          <div className="projects-empty-icon"><HiOutlineSearch /></div>
          <h3>No matching projects found</h3>
          <p>
            No projects match {search ? `"${search}" in ` : ''}the <strong>{filter}</strong> category.
          </p>
          <button
            type="button"
            className="projects-reset-btn"
            onClick={resetFilters}
          >
            Reset Filters ({projects.length} Projects)
          </button>
        </div>
      ) : (
        /* Project Grid */
        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {displayed.map((proj) => (
              <motion.div
                className={`project-card${proj.featured ? ' project-card--featured' : ''}`}
                key={proj.code || proj.title}
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.32 }}
                whileHover={{ y: -9 }}
              >
                {proj.featured && <div className="project-featured-badge"><FaStar /> Featured</div>}
                <div className="project-icon">{getProjectIcon(proj)}</div>
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <div className="tech-stack">
                  {proj.tech.map((t, i) => (
                    <span key={i}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {proj.live && (
                    <a href={proj.live} target="_blank" rel="noreferrer" className="project-link project-link--live">
                      <HiOutlineExternalLink /> Live Demo
                    </a>
                  )}
                  {proj.code && (
                    <a href={proj.code} target="_blank" rel="noreferrer" className="project-link project-link--code">
                      <SiGithub /> Source Code
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Pagination / More Button */}
      {(hasMore || visibleCount > 8) && (
        <motion.div className="more-button-container" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}>
          {hasMore && (
            <motion.button className="more-button" onClick={loadMore} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Show More Projects ({filtered.length - visibleCount} remaining)
            </motion.button>
          )}
          {visibleCount > 8 && (
            <motion.button
              className="more-button more-button--secondary"
              onClick={() => setVisibleCount(8)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Show Less
            </motion.button>
          )}
        </motion.div>
      )}
    </section>
  );
};

export default Projects;