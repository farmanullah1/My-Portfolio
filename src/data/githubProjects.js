export const GITHUB_USERNAME = 'farmanullah1';
export const GITHUB_REPOS_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

export const getRepoSlug = (project) => {
  if (project?.repo) return project.repo.toLowerCase();
  const match = (project?.code || '').match(/github\.com\/[^/]+\/([^/?#]+)/i);
  return match ? match[1].toLowerCase() : (project?.title || '').toLowerCase();
};

export const CURATED_PROJECTS = [
  // ── Flagship & Featured Projects ───────────────────────────────────────────
  {
    repo: 'Gadd-Kaam-SkillSwap-Pakistan',
    title: 'Gadd Kaam — SkillSwap Pakistan -MERN Stack - FYP',
    iconKey: 'users',
    desc: 'A secure, MERN-stack platform for cashless skill exchanging featuring CNIC verification and real-time trading.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    live: 'https://gadd-kaam-skillswap-pakistan.netlify.app/',
    code: 'https://github.com/farmanullah1/Gadd-Kaam-SkillSwap-Pakistan',
    featured: true,
  },
  {
    repo: 'MindBook---MERN',
    title: 'MindBook - Social Media Platform',
    iconKey: 'users',
    desc: 'A comprehensive social networking platform built with the MERN stack, featuring user authentication, post creation, and real-time interactions.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript'],
    live: 'https://farmanullah1.github.io/MindBook---MERN/',
    code: 'https://github.com/farmanullah1/MindBook---MERN',
    featured: true,
  },
  {
    repo: 'FPM',
    title: 'FPM — Windows Performance & System Utility',
    iconKey: 'desktop',
    desc: 'High-performance Windows 10/11 system utility built in C# (.NET 8 & WPF MVVM). Features live memory boost, deep multi-tier disk cleanup, process & startup manager, Windows Defender/Update protection, and quick toolbox.',
    tech: ['C#', '.NET 8', 'WPF', 'MVVM', 'Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/FPM',
    featured: true,
  },
  {
    repo: 'Solara-Bay-Afterglow-Web-Game',
    title: 'Solara Bay: Afterglow — Open-World 3D Web Game',
    iconKey: 'game',
    desc: 'Original browser-based open-world action-driving prototype set in a fictional 1986 coastal city, built as a Three.js and Vite WebGL 2 vertical slice centered on the Marina Crescent district.',
    tech: ['JavaScript', 'Three.js', 'WebGL 2', 'Vite'],
    live: '',
    code: 'https://github.com/farmanullah1/Solara-Bay-Afterglow-Web-Game',
    featured: true,
  },
  {
    repo: 'PDF-Site-Vite',
    title: 'PDF Tools Studio (React + Vite)',
    iconKey: 'pdf',
    desc: 'Responsive PDF tools web application offering client-side merge, split, compress, convert, edit, and unlock workflows built with React, Vite, and Tailwind CSS.',
    tech: ['React.js', 'TypeScript', 'Vite', 'Tailwind CSS'],
    live: 'https://pdf-site-jw4azkrfz-far-2631.vercel.app/',
    code: 'https://github.com/farmanullah1/PDF-Site-Vite',
    featured: true,
  },
  {
    repo: 'Whatsapp-API-Web-Integration',
    title: 'WhatsApp API Web Integration',
    iconKey: 'server',
    desc: 'Self-hosted WhatsApp REST API powered by Node.js, Express, and whatsapp-web.js with text & media messaging, group chats, persistent QR sessions, anti-ban rate-limited queues, HMAC-signed webhooks, and API key auth.',
    tech: ['Node.js', 'Express.js', 'JavaScript', 'REST API'],
    live: '',
    code: 'https://github.com/farmanullah1/Whatsapp-API-Web-Integration',
    featured: true,
  },
  {
    repo: 'SCRM-CRM-Node-React.js',
    title: 'SCRM — CRM Platform (Node & React)',
    iconKey: 'users',
    desc: 'Full-stack Customer Relationship Management (CRM) web application built with Node.js, Express, and React.js for tracking leads, clients, and sales pipelines.',
    tech: ['React.js', 'Node.js', 'Express.js', 'JavaScript'],
    live: 'https://scrm-crm-node-reactjs.vercel.app',
    code: 'https://github.com/farmanullah1/SCRM-CRM-Node-React.js',
  },

  // ── Existing Portfolio Web & Full-Stack Projects ───────────────────────────
  {
    repo: 'Nexa-Habit-Habit-Tracker-App',
    title: 'Nexa-Habit-Habit-Tracker-App',
    iconKey: 'sun',
    desc: 'Nexa Habit is a modern, high-performance habit tracking web application designed with a Glassmorphism aesthetic (inspired by iOS design language). It features soft gradients, deep blur effects, and smooth animations to provide a calm and focused productivity experience.',
    tech: ['React.js', 'Framer Motion', 'OpenWeatherMap', 'WeatherAPI'],
    live: 'https://farmanullah1.github.io/Nexa-Habit-Habit-Tracker-App/',
    code: 'https://github.com/farmanullah1/Nexa-Habit-Habit-Tracker-App',
  },
  {
    repo: 'fridge.pk-E-commerce-platform-React',
    title: 'fridge.pk - E-commerce Platform',
    iconKey: 'bag',
    desc: 'A specialized e-commerce platform for home appliances, featuring a modern React-based UI, product filtering, and a seamless shopping experience.',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://farmanullah1.github.io/fridge.pk-E-commerce-platform-React/',
    code: 'https://github.com/farmanullah1/fridge.pk-E-commerce-platform-React',
    featured: false,
  },
  {
    repo: 'SkyCast--Weather-Dashboard',
    title: 'SkyCast - Weather Dashboard - React.js',
    iconKey: 'sun',
    desc: 'A fully functional, modern, and animated Weather Dashboard built with React, Vite, Framer Motion, OpenWeatherMap, and WeatherAPI. Features include real-time weather data, a 5-day forecast, hourly forecast, stunning dynamic backgrounds, temperature unit toggling, and geolocation support.',
    tech: ['React.js', 'Framer Motion', 'Tailwind CSS'],
    live: 'https://farmanullah1.github.io/SkyCast--Weather-Dashboard/',
    code: 'https://github.com/farmanullah1/SkyCast--Weather-Dashboard',
  },
  {
    repo: 'Taskly---Modern-Todo-Task-Manager-App',
    title: 'Taskly - Modern Todo Task Manager App - React.js',
    iconKey: 'clipboard',
    desc: 'A sleek and efficient task management application with a beautiful glassmorphism UI, task persistence, and smooth Framer Motion animations.',
    tech: ['React.js', 'Framer Motion', 'Tailwind CSS'],
    live: 'https://farmanullah1.github.io/Taskly---Modern-Todo-Task-Manager-App/',
    code: 'https://github.com/farmanullah1/Taskly---Modern-Todo-Task-Manager-App',
  },
  {
    repo: 'KALEIDO-eCommerce--MERN',
    title: 'KALEIDO - Modern eCommerce Store',
    iconKey: 'cube',
    desc: 'A premium, high-performance eCommerce application leveraging the MERN stack for a robust shopping experience with advanced state management.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript'],
    live: 'https://farmanullah1.github.io/KALEIDO-eCommerce--MERN/',
    code: 'https://github.com/farmanullah1/KALEIDO-eCommerce--MERN',
    featured: false,
  },
  {
    repo: 'BalanceByte-ASP.NET-Core-MVC-App',
    title: 'BalanceByte - ASP.NET Core',
    iconKey: 'dollar',
    desc: 'Simple mobile balance checker with smooth UI transitions that tells you how much total balance you will get if you load a specific amount (e.g., load 100).',
    tech: ['C#', 'ASP.NET Core', 'MVC', 'SQL Server'],
    live: '',
    code: 'https://github.com/farmanullah1/BalanceByte-ASP.NET-Core-MVC-App',
  },
  {
    repo: 'iNotebook',
    title: 'iNotebook - Cloud Notes',
    iconKey: 'book',
    desc: 'Secure MERN stack application for managing notes on the cloud, featuring JWT authentication and persistent storage.',
    tech: ['Node.js', 'React.js', 'MongoDB', 'Express'],
    live: 'https://farmanullah1.github.io/iNotebook/',
    code: 'https://github.com/farmanullah1/iNotebook',
  },
  {
    repo: 'Kurrent-News-Top-Headlines-Tech-Politics-Sports',
    title: 'Kurrent News',
    iconKey: 'globe',
    desc: 'A global news SPA featuring a Triple-API fallback architecture, infinite scrolling, and dark mode.',
    tech: ['React.js', 'NewsAPI', 'Bootstrap'],
    live: 'https://farmanullah1.github.io/Kurrent-News-Top-Headlines-Tech-Politics-Sports/',
    code: 'https://github.com/farmanullah1/Kurrent-News-Top-Headlines-Tech-Politics-Sports',
  },
  {
    repo: 'Memory-Card-Matching-Game',
    title: 'Memory Card Matching Game',
    iconKey: 'puzzle',
    desc: 'A beautiful, fully responsive memory card matching game built with React, TypeScript, and Vite. This game features smooth animations, multiple themes, sound effects, and high score tracking.',
    tech: ['React.js', 'TypeScript', 'Vite'],
    live: 'https://farmanullah1.github.io/Memory-Card-Matching-Game/',
    code: 'https://github.com/farmanullah1/Memory-Card-Matching-Game',
  },
  {
    repo: 'TextRepeat---React',
    title: 'TextRepeat Studio',
    iconKey: 'duplicate',
    desc: 'Highly efficient text manipulation and repetition tool built with React for rapid content generation and formatting.',
    tech: ['React.js', 'JavaScript'],
    live: 'https://farmanullah1.github.io/TextRepeat---React/',
    code: 'https://github.com/farmanullah1/TextRepeat---React',
  },
  {
    repo: 'CRUD-App-Using-ASP-Core-Web-API',
    title: 'ASP.NET Core CRUD API',
    iconKey: 'server',
    desc: 'Robust REST API demonstrating repository patterns, efficient CRUD operations, and modern .NET backend practices.',
    tech: ['C#', 'ASP.NET Core', 'Web API'],
    live: '',
    code: 'https://github.com/farmanullah1/CRUD-App-Using-ASP-Core-Web-API',
  },
  {
    repo: 'BalanceWave-React',
    title: 'BalanceWave - React',
    iconKey: 'tablet',
    desc: 'Mobile balance checker that lets a user enter a recharge amount and immediately shows the net balance received with smooth transitions.',
    tech: ['React.js', 'Framer Motion', 'Tailwind CSS'],
    live: 'https://farmanullah1.github.io/BalanceWave-React/',
    code: 'https://github.com/farmanullah1/BalanceWave-React',
  },
  {
    repo: 'Stone-Paper-Scissors-Game-HTML-CSS-JS',
    title: 'Stone, Paper, Scissors',
    iconKey: 'hand',
    desc: 'Interactive browser game featuring dynamic UI updates and classic game logic.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://farmanullah1.github.io/Stone-Paper-Scissors-Game-HTML-CSS-JS/',
    code: 'https://github.com/farmanullah1/Stone-Paper-Scissors-Game-HTML-CSS-JS',
  },
  {
    repo: 'TextUtils-React.js',
    title: 'TextUtils Studio',
    iconKey: 'pencil',
    desc: 'Premium browser-based text manipulation toolkit with a "Deep Cyber Glass" UI offering 100+ formatting, extraction, and cryptography tools.',
    tech: ['React.js', 'Bootstrap'],
    live: 'https://farmanullah1.github.io/TextUtils-React.js/',
    code: 'https://github.com/farmanullah1/TextUtils-React.js',
  },
  {
    repo: 'Tic-Tac-Toe-HTML-CSS-JS',
    title: 'Tic-Tac-Toe',
    iconKey: 'x',
    desc: 'A classic Tic-Tac-Toe web game featuring responsive design and state management for turn-based gameplay.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://farmanullah1.github.io/Tic-Tac-Toe-HTML-CSS-JS/',
    code: 'https://github.com/farmanullah1/Tic-Tac-Toe-HTML-CSS-JS',
  },
  {
    repo: 'Modern-Tetris',
    title: 'Modern Tetris',
    iconKey: 'grid',
    desc: 'A sleek, TypeScript-powered rendition of the classic arcade game featuring fluid animations, score tracking, and progressive difficulty.',
    tech: ['TypeScript', 'HTML5 Canvas', 'CSS3'],
    live: 'https://farmanullah1.github.io/Modern-Tetris/',
    code: 'https://github.com/farmanullah1/Modern-Tetris',
  },
  {
    repo: 'Snake-Game',
    title: 'Classic Snake Game',
    iconKey: 'game',
    desc: 'A high-performance Snake game built with TypeScript, emphasizing clean code architecture and responsive controls.',
    tech: ['TypeScript', 'CSS', 'JavaScript'],
    live: 'https://farmanullah1.github.io/Snake-Game/',
    code: 'https://github.com/farmanullah1/Snake-Game',
  },
  {
    repo: 'Spotify-node-',
    title: 'Spotify-Node',
    iconKey: 'music',
    desc: 'A high-performance Spotify app with Node.js, emphasizing clean code architecture and responsive controls.',
    tech: ['Node.js', 'CSS', 'JavaScript', 'EJS', 'reactjs', 'Vite', 'Spotify API'],
    live: 'https://farmanullah1.github.io/Spotify-Node/',
    code: 'https://github.com/farmanullah1/Spotify-node-',
  },
  {
    repo: 'Insta-Like-App-Node-Complete',
    title: 'Insta-Like-App-Node-Complete',
    iconKey: 'server',
    desc: 'A full-featured Instagram-like social web app built with Node.js, Express, EJS, and SQL Server.',
    tech: ['Node.js', 'CSS', 'JavaScript', 'EJS', 'reactjs', 'Vite', 'SQL Server'],
    live: 'https://farmanullah1.github.io/Insta-Like-App-Node-Complete/',
    code: 'https://github.com/farmanullah1/Insta-Like-App-Node-Complete',
  },
  {
    repo: 'trademark-now-pay-later-php',
    title: 'Trademark Now Pay Later PHP',
    iconKey: 'dollar',
    desc: 'Now Pay Later trademark filing & payment web application built with PHP and MySQL.',
    tech: ['PHP', 'CSS', 'JavaScript', 'MySQL'],
    live: '',
    code: 'https://github.com/farmanullah1/trademark-now-pay-later-php',
  },
  {
    repo: 'trademark-verification-serivces',
    title: 'Trademark Verification Services PHP',
    iconKey: 'shield',
    desc: 'Trademark Verification Services web application built with PHP and MySQL.',
    tech: ['PHP', 'CSS', 'JavaScript', 'MySQL'],
    live: '',
    code: 'https://github.com/farmanullah1/trademark-verification-serivces',
  },
  {
    repo: 'karachi-biennale',
    title: 'Karachi Biennale',
    iconKey: 'globe',
    desc: 'Karachi Biennale cultural showcase and exhibition website.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    live: 'https://farmanullah1.github.io/karachi-biennale',
    code: 'https://github.com/farmanullah1/karachi-biennale',
  },
  {
    repo: 'markcrest-law',
    title: 'Markcrest Law',
    iconKey: 'globe',
    desc: 'Markcrest Law corporate legal services website.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MS SQL Server'],
    live: 'https://farmanullah1.github.io/markcrest-law',
    code: 'https://github.com/farmanullah1/markcrest-law',
  },
  {
    repo: 'NexaShop-Full-E-Commerce-Platform',
    title: 'NexaShop - Full E-Commerce Platform',
    iconKey: 'bag',
    desc: 'Full E-Commerce Platform built across React, Redux Toolkit, and .NET / SQL Server backends.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MS SQL Server', 'Dot Net', 'ASP .Net', 'Bootstrap', 'Dot Net MVC', 'ASP .Net Core', 'React.js', 'Redux', 'Redux Toolkit', 'React Router', 'Vite', 'C#'],
    live: 'https://farmanullah1.github.io/NexaShop-Full-E-Commerce-Platform',
    code: 'https://github.com/farmanullah1/NexaShop-Full-E-Commerce-Platform',
  },
  {
    repo: 'ULTRA-FIGHTER-X',
    title: 'ULTRA FIGHTER X',
    iconKey: 'game',
    desc: 'An action-packed web fighting game featuring animated combat moves, health bars, combo mechanics, and smooth GSAP animations.',
    tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'GSAP'],
    live: 'https://farmanullah1.github.io/ULTRA-FIGHTER-X/',
    code: 'https://github.com/farmanullah1/ULTRA-FIGHTER-X',
  },
  {
    repo: '8-ball-Pool',
    title: '8 Ball Pool',
    iconKey: 'game',
    desc: 'A classic 8 Ball Pool web game featuring accurate ball collision physics, cue stick controls, and full game-state logic.',
    tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Node.js', 'MySQL', 'Vite', 'Bootstrap', 'Redux', 'Redux Toolkit', 'React Router'],
    live: 'https://farmanullah1.github.io/8-ball-Pool/',
    code: 'https://github.com/farmanullah1/8-ball-Pool',
  },
  {
    repo: 'Ludo',
    title: 'Ludo',
    iconKey: 'game',
    desc: 'An interactive digital board game of Ludo with multiplayer turn logic, token movement animations, and dice rolling.',
    tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Vite', 'Bootstrap', 'Redux', 'Redux Toolkit', 'React Router'],
    live: 'https://farmanullah1.github.io/Ludo/',
    code: 'https://github.com/farmanullah1/Ludo',
  },
  {
    repo: 'ApexRush-3D-Web-Racing-Game',
    title: 'ApexRush-3D-Web-Racing-Game',
    iconKey: 'game',
    desc: 'A high-performance 3D web racing game built with Three.js and React, featuring dynamic camera perspectives and responsive physics.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Three.js', 'React.js', 'Vite', 'Bootstrap', 'Redux', 'Redux Toolkit', 'React Router'],
    live: 'https://farmanullah1.github.io/ApexRush-3D-Web-Racing-Game/',
    code: 'https://github.com/farmanullah1/ApexRush-3D-Web-Racing-Game',
  },
  {
    repo: '3D-RACING-GAME',
    title: '3D-RACING-GAME',
    iconKey: 'game',
    desc: 'An immersive 3D racing game featuring dynamic tracks, vehicle handling, and responsive controls.',
    tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Three.js', 'React.js', 'Vite', 'Bootstrap', 'Redux', 'Redux Toolkit', 'React Router'],
    live: 'https://farmanullah1.github.io/3D-RACING-GAME/',
    code: 'https://github.com/farmanullah1/3D-RACING-GAME',
  },
  {
    repo: '2D-RACING-GAME',
    title: '2D-RACING-GAME',
    iconKey: 'game',
    desc: 'A fast-paced 2D arcade racing game with obstacle avoidance, smooth collision detection, and score tracking.',
    tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Three.js', 'React.js', 'Vite', 'Bootstrap', 'Redux', 'Redux Toolkit', 'React Router'],
    live: 'https://farmanullah1.github.io/2D-RACING-GAME/',
    code: 'https://github.com/farmanullah1/2D-RACING-GAME',
  },
  {
    repo: 'Grove-AI',
    title: 'Grove AI',
    iconKey: 'terminal',
    desc: 'An AI-powered web platform with an interactive user interface, smart generative responses, and responsive design.',
    tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React.js', 'Vite', 'Bootstrap', 'Redux', 'Redux Toolkit', 'React Router'],
    live: 'https://farmanullah1.github.io/Grove-AI/',
    code: 'https://github.com/farmanullah1/Grove-AI',
  },
  {
    repo: 'AirShare',
    title: 'AirShare',
    iconKey: 'globe',
    desc: 'A seamless, web-based file and media sharing application engineered for fast, lightweight local-network data transfers.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Vite', 'Bootstrap', 'Redux', 'Redux Toolkit', 'React Router'],
    live: 'https://farmanullah1.github.io/AirShare/',
    code: 'https://github.com/farmanullah1/AirShare',
  },
  {
    repo: 'Portfolio-2024',
    title: 'Old Portfolio - (2024)',
    iconKey: 'globe',
    desc: 'My 2024 Portfolio Website built with HTML, CSS and JavaScript, emphasizing clean code architecture and responsive controls.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Web Basics'],
    live: 'https://farmanullah1.github.io/Portfolio-2024/',
    code: 'https://github.com/farmanullah1/Portfolio-2024',
  },
  {
    repo: 'Portfolio-HTML-CSS-JS',
    title: 'Portfolio - HTML CSS JS (2025)',
    iconKey: 'globe',
    desc: 'Portfolio website crafted with semantic HTML, modern CSS, and GSAP animations.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    live: 'https://farmanullah1.github.io/Portfolio-HTML-CSS-JS/',
    code: 'https://github.com/farmanullah1/Portfolio-HTML-CSS-JS',
  },
  {
    repo: 'My-Portfolio',
    title: 'MyPortfolio - (Latest - 2026)',
    iconKey: 'code',
    desc: 'My personal portfolio website built with React.js and Framer Motion, showcasing full-stack, mobile, and desktop projects.',
    tech: ['React.js', 'CSS', 'JavaScript', 'Vite', 'Framer Motion'],
    live: 'https://farmanullah1.github.io/My-Portfolio/',
    code: 'https://github.com/farmanullah1/My-Portfolio',
  },

  // ── Android / Kotlin & Mobile Projects ─────────────────────────────────────
  {
    repo: 'HISAAB-DO-BHAI',
    title: 'Hisaab Do Bhai (Android)',
    iconKey: 'mobile',
    desc: 'Native Kotlin Android expense-splitting and personal ledger app (حساب دو بھائی) for managing shared bills and daily finances.',
    tech: ['Kotlin', 'Android', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/HISAAB-DO-BHAI',
  },
  {
    repo: 'HISAAB',
    title: 'Hisaab — Expense Tracker (Kotlin)',
    iconKey: 'mobile',
    desc: 'Android Kotlin bookkeeping application for recording transactions, balances, and expense categories.',
    tech: ['Kotlin', 'Android', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/HISAAB',
  },
  {
    repo: 'Vault-Secure-App',
    title: 'Vault Secure App',
    iconKey: 'shield',
    desc: 'Privacy-focused Kotlin Android vault application designed to lock and safeguard sensitive files and credentials.',
    tech: ['Kotlin', 'Android', 'Security', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Vault-Secure-App',
  },
  {
    repo: 'BalanceWave-Android-App',
    title: 'BalanceWave — Android App',
    iconKey: 'mobile',
    desc: 'Native Kotlin Android edition of BalanceWave for calculating mobile recharge deductions and net receivable balance.',
    tech: ['Kotlin', 'Android', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/BalanceWave-Android-App',
  },
  {
    repo: 'Video-to-Audio-Android-App',
    title: 'Video to Audio Converter (Android)',
    iconKey: 'music',
    desc: 'Android utility built in Kotlin for fast on-device audio extraction and conversion from video files.',
    tech: ['Kotlin', 'Android', 'Media', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Video-to-Audio-Android-App',
  },
  {
    repo: 'Eclipse-Companion-',
    title: 'Eclipse Companion',
    iconKey: 'mobile',
    desc: 'Native Kotlin Android companion application with streamlined utility workflows and dark-first mobile UI.',
    tech: ['Kotlin', 'Android', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Eclipse-Companion-',
  },
  {
    repo: 'SonicBloom',
    title: 'SonicBloom',
    iconKey: 'music',
    desc: 'Kotlin Android audio experience featuring modern media playback controls and clean Material design.',
    tech: ['Kotlin', 'Android', 'Audio', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/SonicBloom',
  },
  {
    repo: 'Pulse-Player-Music-Player',
    title: 'Pulse Player — Music Player',
    iconKey: 'music',
    desc: 'Native Kotlin Android offline music player supporting playlists, library scanning, and responsive playback controls.',
    tech: ['Kotlin', 'Android', 'Music Player', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Pulse-Player-Music-Player',
  },
  {
    repo: 'Far-Gallery-',
    title: 'Far Gallery',
    iconKey: 'mobile',
    desc: 'Lightweight, fast Kotlin Android photo and media gallery built for smooth local album browsing.',
    tech: ['Kotlin', 'Android', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Far-Gallery-',
  },
  {
    repo: 'Duplicate-Music-Remover-App',
    title: 'Duplicate Music Remover App',
    iconKey: 'music',
    desc: 'Kotlin Android storage cleaner that scans device audio libraries to detect and remove duplicate music tracks.',
    tech: ['Kotlin', 'Android', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Duplicate-Music-Remover-App',
  },
  {
    repo: 'Namaz-Times',
    title: 'Namaz Times',
    iconKey: 'mobile',
    desc: 'Native Kotlin Android prayer-times companion displaying accurate daily salah schedules and reminders.',
    tech: ['Kotlin', 'Android', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Namaz-Times',
  },
  {
    repo: 'balance_wave_flutter',
    title: 'BalanceWave — Flutter',
    iconKey: 'mobile',
    desc: 'Cross-platform Dart & Flutter implementation of the BalanceWave mobile recharge and tax calculator app.',
    tech: ['Flutter', 'Dart', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/balance_wave_flutter',
  },
  {
    repo: 'Portfolio-Flutter',
    title: 'Portfolio — Flutter',
    iconKey: 'mobile',
    desc: 'Cross-platform mobile & web portfolio showcase built with Dart and Flutter widgets.',
    tech: ['Flutter', 'Dart', 'Mobile'],
    live: '',
    code: 'https://github.com/farmanullah1/Portfolio-Flutter',
  },

  // ── Desktop, Systems & Automation Utilities ────────────────────────────────
  {
    repo: 'audio-auto-mute-rust',
    title: 'Audio Auto-Mute Guardian (Rust)',
    iconKey: 'desktop',
    desc: 'Windows 10/11 audio-protection & Bluetooth earphone companion in Rust (eframe/egui + Core Audio) featuring auto-mute on disconnect, ownership-safe restore, battery telemetry, system tray, and per-device profiles.',
    tech: ['Rust', 'egui', 'Core Audio', 'Windows', 'Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/audio-auto-mute-rust',
  },
  {
    repo: 'audio-auto-mute-Python',
    title: 'Audio Auto-Mute Guardian (Python)',
    iconKey: 'desktop',
    desc: 'Automatically mutes system audio when battery is low or on battery power, built with Python and Windows Core Audio API.',
    tech: ['Python', 'Windows Core Audio', 'HTML', 'Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/audio-auto-mute-Python',
  },
  {
    repo: 'Windows-10-11-Virtual-Desktop-Workspace-Manager',
    title: 'Windows Virtual Desktop Workspace Manager',
    iconKey: 'desktop',
    desc: 'Production-grade Python utility for Windows 10 & 11 to organize, automate, and persist application layouts across Virtual Desktops using COM interop.',
    tech: ['Python', 'Windows COM', 'Automation', 'Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/Windows-10-11-Virtual-Desktop-Workspace-Manager',
  },
  {
    repo: 'Windows-11-Development-Environment-Optimizer-Python',
    title: 'Windows 11 Dev Environment Optimizer',
    iconKey: 'desktop',
    desc: 'Python automation toolkit for tuning Windows 11 developer environments, system settings, and background services.',
    tech: ['Python', 'Windows', 'Automation', 'Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/Windows-11-Development-Environment-Optimizer-Python',
  },
  {
    repo: 'Windows-Laptop-Hibernation-Script-Python',
    title: 'Windows Laptop Hibernation Script',
    iconKey: 'desktop',
    desc: 'Python power-management script for automating safe laptop hibernation thresholds and battery-preserving policies on Windows.',
    tech: ['Python', 'Windows', 'Automation', 'Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/Windows-Laptop-Hibernation-Script-Python',
  },
  {
    repo: 'Windows-11-Debloat',
    title: 'Win11Debloat (Fork)',
    iconKey: 'terminal',
    desc: 'Lightweight PowerShell utility for Windows 10/11 to remove pre-installed bloatware, disable telemetry, and customize system defaults.',
    tech: ['PowerShell', 'Windows', 'Desktop', 'Fork'],
    live: '',
    code: 'https://github.com/farmanullah1/Windows-11-Debloat',
  },
  {
    repo: 'apkstart',
    title: 'APKStart — Android APKs on Windows (Fork)',
    iconKey: 'desktop',
    desc: 'Run Android APKs as native Windows desktop apps with automatic desktop icons, Start-menu entries, and resizable windows via an Electron shell over AOSP/QEMU/ADB.',
    tech: ['JavaScript', 'Electron', 'ADB', 'Desktop', 'Fork'],
    live: '',
    code: 'https://github.com/farmanullah1/apkstart',
  },
  {
    repo: 'APK-START-English',
    title: 'APK-START English Edition',
    iconKey: 'desktop',
    desc: 'English-localized Electron desktop launcher workflow for running and managing Android APK packages on Windows.',
    tech: ['JavaScript', 'Electron', 'Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/APK-START-English',
  },
  {
    repo: 'misterdownloadmanager',
    title: 'Mister Download Manager (Fork)',
    iconKey: 'desktop',
    desc: 'Open-source, clean-room cross-platform download manager written from scratch in pure Rust for Windows, macOS, and Linux.',
    tech: ['Rust', 'Desktop', 'Cross-Platform', 'Fork'],
    live: 'https://misterdownloadmanager.com',
    code: 'https://github.com/farmanullah1/misterdownloadmanager',
  },

  // ── Web Desktop Suites, AI, SMTP & Variant Repos ───────────────────────────
  {
    repo: 'Windows-Like-Desktop-Environment-Productivity-Suite-Updated',
    title: 'Windows Desktop Environment Suite (Updated)',
    iconKey: 'desktop',
    desc: 'Updated TypeScript browser-based Windows-inspired desktop workspace and productivity suite featuring window management and integrated apps.',
    tech: ['TypeScript', 'React.js', 'Web Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/Windows-Like-Desktop-Environment-Productivity-Suite-Updated',
  },
  {
    repo: 'Windows-Like-Desktop-Environment-Productivity-Suite',
    title: 'Windows Desktop Environment Productivity Suite',
    iconKey: 'desktop',
    desc: 'TypeScript web desktop environment simulating a multi-window productivity operating system inside the browser.',
    tech: ['TypeScript', 'React.js', 'Web Desktop'],
    live: '',
    code: 'https://github.com/farmanullah1/Windows-Like-Desktop-Environment-Productivity-Suite',
  },
  {
    repo: 'WordWise-Correctify-AI-Powered-Spelling-Grammar-Corrector',
    title: 'WordWise Correctify — AI Grammar Corrector',
    iconKey: 'pencil',
    desc: 'AI-powered spelling, grammar, and writing clarity assistant built with JavaScript for instant text correction.',
    tech: ['JavaScript', 'AI', 'Web App'],
    live: '',
    code: 'https://github.com/farmanullah1/WordWise-Correctify-AI-Powered-Spelling-Grammar-Corrector',
  },
  {
    repo: 'new-smtp',
    title: 'New SMTP Mailer Service',
    iconKey: 'mail',
    desc: 'Node.js SMTP email delivery service for transactional emails, automated alerts, and backend mail routing.',
    tech: ['Node.js', 'JavaScript', 'SMTP'],
    live: '',
    code: 'https://github.com/farmanullah1/new-smtp',
  },
  {
    repo: 'node-SMTP-',
    title: 'Node SMTP Mailer',
    iconKey: 'mail',
    desc: 'Lightweight Node.js and Nodemailer backend utility for sending authenticated SMTP messages.',
    tech: ['Node.js', 'JavaScript', 'SMTP'],
    live: '',
    code: 'https://github.com/farmanullah1/node-SMTP-',
  },
  {
    repo: 'Gadd-Kaam-SkillSwap-Pakistan-Final-Year-Project',
    title: 'Gadd Kaam — SkillSwap Pakistan (FYP Edition)',
    iconKey: 'users',
    desc: 'Final Year Project repository for Gadd Kaam — SkillSwap Pakistan, built on the MERN stack with CNIC verification and skill-barter workflows.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    live: '',
    code: 'https://github.com/farmanullah1/Gadd-Kaam-SkillSwap-Pakistan-Final-Year-Project',
  },
  {
    repo: 'Gadd-Kaam-SkillSwap-Pakistan-Latest',
    title: 'Gadd Kaam — SkillSwap Pakistan (Latest)',
    iconKey: 'users',
    desc: 'Latest iterative build of the Gadd Kaam SkillSwap Pakistan MERN full-stack marketplace.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    live: '',
    code: 'https://github.com/farmanullah1/Gadd-Kaam-SkillSwap-Pakistan-Latest',
  },
  {
    repo: 'Insta-Like-App-Node',
    title: 'Insta-Like-App-Node',
    iconKey: 'server',
    desc: 'Full-stack Node.js and Express social media web app with feeds, profiles, and interactive posts.',
    tech: ['Node.js', 'Express.js', 'JavaScript'],
    live: 'https://farmanullah1.github.io/Insta-Like-App-Node/',
    code: 'https://github.com/farmanullah1/Insta-Like-App-Node',
  },
  {
    repo: 'trademark-now-pay-later',
    title: 'Trademark Now Pay Later',
    iconKey: 'dollar',
    desc: 'PHP web platform for flexible installment-based trademark registration and client billing.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    live: '',
    code: 'https://github.com/farmanullah1/trademark-now-pay-later',
  },
  {
    repo: 'clinco-solutions',
    title: 'Clinco Solutions',
    iconKey: 'globe',
    desc: 'Responsive business and clinical solutions landing page built with modern HTML and CSS.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: '',
    code: 'https://github.com/farmanullah1/clinco-solutions',
  },

  // ── .NET, Unity, Game & Practice Repositories ─────────────────────────────
  {
    repo: 'CodeFirstASPCore10',
    title: 'Code-First ASP.NET Core 10',
    iconKey: 'server',
    desc: 'ASP.NET Core 10 Entity Framework Code-First database architecture and migration reference application.',
    tech: ['C#', 'ASP.NET Core', 'Entity Framework', 'HTML'],
    live: '',
    code: 'https://github.com/farmanullah1/CodeFirstASPCore10',
  },
  {
    repo: 'Registration-Login-Form-With-Database-Using-Session-Logout-In-ASP.NET-Core-10',
    title: 'ASP.NET Core 10 Auth & Session System',
    iconKey: 'shield',
    desc: 'Database-backed user registration, login, and session logout authentication system implemented in ASP.NET Core 10.',
    tech: ['C#', 'ASP.NET Core', 'SQL Server', 'HTML'],
    live: '',
    code: 'https://github.com/farmanullah1/Registration-Login-Form-With-Database-Using-Session-Logout-In-ASP.NET-Core-10',
  },
  {
    repo: 'BalanceWave-Unity',
    title: 'BalanceWave — Unity Edition',
    iconKey: 'game',
    desc: 'Unity engine build of the BalanceWave interactive recharge and balance calculator experience.',
    tech: ['Unity', 'C#', 'Games'],
    live: '',
    code: 'https://github.com/farmanullah1/BalanceWave-Unity',
  },
  {
    repo: 'ModernTetris--Unity',
    title: 'Modern Tetris — Unity',
    iconKey: 'game',
    desc: 'Unity 2D/3D implementation of Modern Tetris with responsive piece rotation, line clearing, and scoring.',
    tech: ['Unity', 'C#', 'Games'],
    live: '',
    code: 'https://github.com/farmanullah1/ModernTetris--Unity',
  },
  {
    repo: 'Modern-Tetris---React',
    title: 'Modern Tetris — React Edition',
    iconKey: 'grid',
    desc: 'React.js implementation of Modern Tetris featuring component-driven board rendering and keyboard controls.',
    tech: ['React.js', 'JavaScript', 'CSS'],
    live: 'https://farmanullah1.github.io/Modern-Tetris---React/',
    code: 'https://github.com/farmanullah1/Modern-Tetris---React',
  },
  {
    repo: 'farmanullah',
    title: 'Farmanullah — HTML Profile & Portfolio',
    iconKey: 'globe',
    desc: 'Early HTML personal profile and portfolio landing page.',
    tech: ['HTML', 'CSS'],
    live: '',
    code: 'https://github.com/farmanullah1/farmanullah',
  },
  {
    repo: 'farmanullah2',
    title: 'Farmanullah2 — Python Scripts',
    iconKey: 'terminal',
    desc: 'Python scripting and utility experiments repository.',
    tech: ['Python'],
    live: '',
    code: 'https://github.com/farmanullah1/farmanullah2',
  },
  {
    repo: 'Git_Training_v3',
    title: 'Git Training v3',
    iconKey: 'code',
    desc: 'Version control, branching, and collaborative Git workflow practice repository.',
    tech: ['Git', 'CLI'],
    live: '',
    code: 'https://github.com/farmanullah1/Git_Training_v3',
  },
  {
    repo: 'learniggit',
    title: 'Learning Git',
    iconKey: 'code',
    desc: 'Hands-on Git fundamentals, commit history, and merge practice exercises.',
    tech: ['Git', 'CLI'],
    live: '',
    code: 'https://github.com/farmanullah1/learniggit',
  },
];

const inferIconKeyFromRepo = (repo) => {
  const name = (repo.name || '').toLowerCase();
  const lang = (repo.language || '').toLowerCase();
  if (lang === 'kotlin' || lang === 'dart' || name.includes('android') || name.includes('flutter')) return 'mobile';
  if (lang === 'rust' || lang === 'python' || lang === 'powershell' || name.includes('windows')) return 'desktop';
  if (name.includes('game') || name.includes('tetris') || name.includes('unity') || name.includes('pool') || name.includes('ludo')) return 'game';
  if (lang === 'c#' || name.includes('asp') || name.includes('api') || name.includes('smtp')) return 'server';
  return 'code';
};

export const mergeGitHubRepos = (curated, apiRepos) => {
  if (!Array.isArray(apiRepos) || apiRepos.length === 0) return curated;

  const apiBySlug = new Map();
  for (const r of apiRepos) {
    if (r && r.name) apiBySlug.set(r.name.toLowerCase(), r);
  }

  const seenSlugs = new Set();
  const merged = curated.map((item) => {
    const slug = getRepoSlug(item);
    seenSlugs.add(slug);
    const liveRepo = apiBySlug.get(slug);
    if (!liveRepo) return item;

    const liveHomepage =
      liveRepo.homepage && /^https?:\/\//i.test(liveRepo.homepage.trim())
        ? liveRepo.homepage.trim()
        : '';

    return {
      ...item,
      live: item.live || liveHomepage || (liveRepo.has_pages ? `https://${GITHUB_USERNAME}.github.io/${liveRepo.name}/` : ''),
    };
  });

  // Append any newly published repositories not yet in the curated catalog
  for (const r of apiRepos) {
    if (!r?.name) continue;
    const slug = r.name.toLowerCase();
    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    const tech = [];
    if (r.language) tech.push(r.language);
    if (Array.isArray(r.topics)) {
      for (const topic of r.topics.slice(0, 4)) {
        if (topic && !tech.some((t) => t.toLowerCase() === topic.toLowerCase())) {
          tech.push(topic);
        }
      }
    }
    if (r.fork && !tech.includes('Fork')) tech.push('Fork');
    if (tech.length === 0) tech.push('Open Source');

    const liveUrl =
      r.homepage && /^https?:\/\//i.test(r.homepage.trim())
        ? r.homepage.trim()
        : r.has_pages
          ? `https://${GITHUB_USERNAME}.github.io/${r.name}/`
          : '';

    merged.push({
      repo: r.name,
      title: r.name.replace(/[-_]+/g, ' ').trim(),
      iconKey: inferIconKeyFromRepo(r),
      desc: (r.description || '').trim() || `GitHub repository for ${r.name}.`,
      tech,
      live: liveUrl,
      code: r.html_url || `https://github.com/${GITHUB_USERNAME}/${r.name}`,
      featured: false,
    });
  }

  return merged;
};
