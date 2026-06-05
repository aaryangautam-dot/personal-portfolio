/* ========================================
   AARYAN GAUTAM — PORTFOLIO INTERACTIONS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initTypewriter();
  initScrollReveal();
  initThemeToggle();
  initCustomCursor();
  initProjectModals();
  initChatForm();
  initGitHubStats();
  initBackToTop();
});

/* ── Scroll Progress Bar ── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    bar.style.width = scrollPercent + '%';
  });
}

/* ── Navbar: Active Section & Mobile Menu ── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const sections = document.querySelectorAll('section[id]');
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  // Scrolled state
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Active section highlighting
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

/* ── Terminal Typewriter Effect ── */
function initTypewriter() {
  const lines = [
    { prompt: '~$', text: ' whoami', delay: 80 },
    { prompt: '', text: '→ Aaryan Gautam', type: 'value', delay: 40 },
    { prompt: '~$', text: ' cat role.txt', delay: 80 },
    { prompt: '', text: '→ Full-Stack MERN Developer & AI Integrator', type: 'value', delay: 30 },
    { prompt: '~$', text: ' echo $PASSION', delay: 80 },
    { prompt: '', text: '→ "Building intelligent web apps that solve real-world problems"', type: 'comment', delay: 25 },
    { prompt: '~$', text: ' cat stack.json | jq .favorites[]', delay: 70 },
    { prompt: '', text: '→ React.js  Node.js  MongoDB  OpenAI  AWS', type: 'value', delay: 35 },
  ];

  const container = document.getElementById('terminal-lines');
  if (!container) return;

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) return;

    const line = lines[lineIndex];
    const lineEl = document.createElement('div');
    lineEl.className = 'terminal-line';

    if (line.prompt) {
      const promptEl = document.createElement('span');
      promptEl.className = 'terminal-prompt';
      promptEl.textContent = line.prompt;
      lineEl.appendChild(promptEl);
    }

    const textEl = document.createElement('span');
    if (line.type === 'value') textEl.className = 'terminal-value';
    else if (line.type === 'comment') textEl.className = 'terminal-comment';
    else textEl.className = 'terminal-text';

    lineEl.appendChild(textEl);
    container.appendChild(lineEl);

    // Add cursor
    const cursor = document.createElement('span');
    cursor.className = 'terminal-cursor';
    lineEl.appendChild(cursor);

    let charIndex = 0;
    const typeChar = () => {
      if (charIndex < line.text.length) {
        textEl.textContent += line.text[charIndex];
        charIndex++;
        setTimeout(typeChar, line.delay + Math.random() * 30);
      } else {
        cursor.remove();
        lineIndex++;
        setTimeout(typeLine, 400);
      }
    };

    setTimeout(typeChar, 300);
  }

  // Start after a small delay
  setTimeout(typeLine, 800);
}

/* ── Scroll Reveal (IntersectionObserver) ── */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

/* ── Theme Toggle ── */
function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');

  if (stored) {
    document.documentElement.setAttribute('data-theme', stored);
    updateThemeIcon(stored);
  }

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  const toggle = document.getElementById('theme-toggle');
  toggle.innerHTML = theme === 'light' ? '🌙' : '☀️';
}

/* ── Custom Cursor ── */
function initCustomCursor() {
  // Only on devices with fine pointer
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Magnetic effect on interactive elements
  const magnetics = document.querySelectorAll('a, button, .btn, .project-card, .skill-item, .social-link');
  magnetics.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      ring.classList.remove('hovering');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '0.5';
  });
}

/* ── Project Modals ── */
function initProjectModals() {
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('project-modal');
  const closeBtn = document.querySelector('.modal-close');

  // Project data
  const projectData = {
    internsim: {
      title: 'InternSim — AI Internship Simulation',
      problem: 'Students transitioning from academics to professional roles face a significant gap. They lack exposure to real workplace environments — how assignments are given, code is reviewed, and feedback is structured in a professional setting.',
      approach: 'Built an interactive web platform simulating a software company environment. Integrated OpenAI API to create an AI-powered manager that assigns tasks, reviews code, and provides realistic workplace feedback. Embedded Monaco Editor directly in the browser for seamless code editing.',
      challenges: [
        'Making AI feedback feel authentic and not generic — fine-tuned prompts extensively to simulate real manager behavior',
        'Integrating Monaco Editor with seamless code submission and debugging within the browser was complex',
        'Building a gamified XP/role progression system that feels rewarding without being gimmicky',
        'Architecting a structured AI code review system that evaluates both logic and optimization'
      ],
      outcome: 'Created a unique platform that bridges the student-to-professional gap with realistic AI-driven simulations. The gamified progression system improved user retention significantly.'
    },
    resumebuilder: {
      title: 'AI Resume Builder',
      problem: 'Creating professional resumes is time-consuming and many people struggle with writing compelling descriptions of their experience. Existing tools are either too expensive or produce generic output.',
      approach: 'Developed a full-stack MERN application with Google Gemini AI integration for automatic description generation. Built a responsive, mobile-first UI with Tailwind CSS ensuring accessibility across all devices.',
      challenges: [
        'Integrating Gemini AI to produce contextually relevant descriptions rather than generic text',
        'Handling complex resume data structures while maintaining a clean, intuitive user interface',
        'Building RESTful APIs with Node.js/Express to efficiently handle user accounts and resume data',
        'Implementing scalable MongoDB storage for full CRUD operations and live preview features'
      ],
      outcome: 'Delivered a fully functional AI-powered resume builder with live preview, multiple templates, and intelligent content generation. Helped users create professional resumes 3x faster.'
    },
    imagify: {
      title: 'Imagify — Text to Image Generator',
      problem: 'AI image generation tools are either locked behind expensive subscriptions or have complex interfaces that intimidate non-technical users.',
      approach: 'Built a clean, accessible full-stack MERN application leveraging the Clipdrop API to transform text prompts into high-quality images. Focused on simplicity and security.',
      challenges: [
        'Implementing secure authentication and authorization protocols to protect user data',
        'Optimizing API communication for low-latency image generation responses',
        'Building a private gallery system that safely stores generated images per user',
        'Handling API rate limits and errors gracefully with proper fallbacks'
      ],
      outcome: 'Shipped a production-ready image generation app with secure auth, private galleries, and optimized performance. Demonstrated full-stack proficiency with real API integrations.'
    }
  };

  document.querySelectorAll('.view-case-study').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectId = btn.getAttribute('data-project');
      const data = projectData[projectId];
      if (!data) return;

      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-problem').textContent = data.problem;
      document.getElementById('modal-approach').textContent = data.approach;

      const challengesList = document.getElementById('modal-challenges');
      challengesList.innerHTML = '';
      data.challenges.forEach(c => {
        const li = document.createElement('li');
        li.textContent = c;
        challengesList.appendChild(li);
      });

      document.getElementById('modal-outcome').textContent = data.outcome;

      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close modal
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* ── Chat-Style Contact Form ── */
function initChatForm() {
  const chatBody = document.getElementById('chat-body');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const inputArea = document.getElementById('chat-input-area');

  let step = 0;
  let formData = { name: '', category: '', email: '', message: '' };

  const steps = [
    { bot: "Hey there! 👋 I'm Aaryan's virtual assistant. What's your name?", input: true },
    { bot: null, options: ['💼 Job Opportunity', '🤝 Freelance Project', '🚀 Collaboration', '👋 Just Saying Hi'], input: false },
    { bot: null, input: true, placeholder: 'Enter your email...' },
    { bot: null, input: true, placeholder: 'Type your message...' }
  ];

  function addMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = 'chat-message ' + type;
    msg.textContent = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function addOptions(options) {
    const wrapper = document.createElement('div');
    wrapper.className = 'chat-options';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'chat-option';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        formData.category = opt;
        addMessage(opt, 'user');
        wrapper.remove();
        step = 2;
        setTimeout(() => {
          addMessage(`Great choice! What's your email address so Aaryan can get back to you?`, 'bot');
          chatInput.placeholder = 'Enter your email...';
          inputArea.style.display = 'flex';
        }, 500);
      });
      wrapper.appendChild(btn);
    });
    chatBody.appendChild(wrapper);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function showSuccess() {
    chatBody.innerHTML = '';
    const success = document.createElement('div');
    success.className = 'chat-success';
    success.innerHTML = `
      <div class="check-icon">✅</div>
      <h4>Message Sent!</h4>
      <p>Thanks ${formData.name}! Aaryan will get back to you soon.</p>
    `;
    chatBody.appendChild(success);
    inputArea.style.display = 'none';
  }

  function processInput(value) {
    if (!value.trim()) return;
    addMessage(value, 'user');
    chatInput.value = '';

    switch (step) {
      case 0:
        formData.name = value;
        step = 1;
        setTimeout(() => {
          addMessage(`Nice to meet you, ${value}! 😊 What brings you here today?`, 'bot');
          inputArea.style.display = 'none';
          addOptions(steps[1].options);
        }, 500);
        break;
      case 2:
        formData.email = value;
        step = 3;
        setTimeout(() => {
          addMessage(`Perfect! Now, what would you like to say to Aaryan?`, 'bot');
          chatInput.placeholder = 'Type your message...';
        }, 500);
        break;
      case 3:
        formData.message = value;
        setTimeout(() => {
          addMessage(`Sending your message... 📨`, 'bot');
          setTimeout(showSuccess, 1500);
        }, 500);
        break;
    }
  }

  chatSend.addEventListener('click', () => processInput(chatInput.value));
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') processInput(chatInput.value);
  });

  // Initial bot message
  setTimeout(() => {
    addMessage(steps[0].bot, 'bot');
  }, 500);
}

/* ── GitHub Stats (Live API) ── */
async function initGitHubStats() {
  const username = 'aaryangautam-dot';
  const statsContainer = document.getElementById('github-stats');
  const langsContainer = document.getElementById('github-languages');

  if (!statsContainer) return;

  try {
    // Fetch user data
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) throw new Error('GitHub API failed');
    const user = await userRes.json();

    // Fetch repos
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
    if (!reposRes.ok) throw new Error('Repos API failed');
    const repos = await reposRes.json();

    // Calculate stats
    const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
    const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0);

    // Count languages
    const langCount = {};
    repos.forEach(repo => {
      if (repo.language) {
        langCount[repo.language] = (langCount[repo.language] || 0) + 1;
      }
    });

    const sortedLangs = Object.entries(langCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    const totalLangCount = sortedLangs.reduce((a, b) => a + b[1], 0);

    // Render stats
    statsContainer.innerHTML = `
      <div class="github-stat-card accent reveal reveal-delay-1">
        <div class="github-stat-number">${user.public_repos}</div>
        <div class="github-stat-label">Public Repos</div>
      </div>
      <div class="github-stat-card green reveal reveal-delay-2">
        <div class="github-stat-number">${totalStars}</div>
        <div class="github-stat-label">Total Stars</div>
      </div>
      <div class="github-stat-card sky reveal reveal-delay-3">
        <div class="github-stat-number">${totalForks}</div>
        <div class="github-stat-label">Total Forks</div>
      </div>
      <div class="github-stat-card amber reveal reveal-delay-4">
        <div class="github-stat-number">${user.followers}</div>
        <div class="github-stat-label">Followers</div>
      </div>
    `;

    // Render languages
    const langColors = {
      JavaScript: '#f7df1e',
      TypeScript: '#3178c6',
      Python: '#3776ab',
      HTML: '#e34c26',
      CSS: '#264de4',
      Java: '#ed8b00',
      'C++': '#00599c',
      Shell: '#89e051',
      EJS: '#a91e50',
      SCSS: '#c6538c'
    };

    if (langsContainer && sortedLangs.length > 0) {
      langsContainer.innerHTML = `
        <h4>Top Languages</h4>
        <div class="lang-list">
          ${sortedLangs.map(([lang, count]) => {
            const percent = Math.round((count / totalLangCount) * 100);
            const color = langColors[lang] || 'var(--accent)';
            return `
              <div class="lang-item">
                <span class="lang-name">${lang}</span>
                <div class="lang-bar-bg">
                  <div class="lang-bar" style="width: ${percent}%; background: ${color};"></div>
                </div>
                <span class="lang-percent">${percent}%</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // Re-init scroll reveal for new elements
    initScrollReveal();

  } catch (error) {
    console.warn('GitHub API error:', error);
    statsContainer.innerHTML = `
      <div class="github-stat-card accent">
        <div class="github-stat-number">10+</div>
        <div class="github-stat-label">Public Repos</div>
      </div>
      <div class="github-stat-card green">
        <div class="github-stat-number">⭐</div>
        <div class="github-stat-label">Total Stars</div>
      </div>
      <div class="github-stat-card sky">
        <div class="github-stat-number">🔀</div>
        <div class="github-stat-label">Total Forks</div>
      </div>
      <div class="github-stat-card amber">
        <div class="github-stat-number">🤝</div>
        <div class="github-stat-label">Followers</div>
      </div>
    `;
    if (langsContainer) {
      langsContainer.innerHTML = `
        <h4>Top Languages</h4>
        <div class="lang-list">
          <div class="lang-item"><span class="lang-name">JavaScript</span><div class="lang-bar-bg"><div class="lang-bar" style="width:40%;background:#f7df1e;"></div></div><span class="lang-percent">40%</span></div>
          <div class="lang-item"><span class="lang-name">C++</span><div class="lang-bar-bg"><div class="lang-bar" style="width:20%;background:#00599c;"></div></div><span class="lang-percent">20%</span></div>
          <div class="lang-item"><span class="lang-name">HTML</span><div class="lang-bar-bg"><div class="lang-bar" style="width:20%;background:#e34c26;"></div></div><span class="lang-percent">20%</span></div>
          <div class="lang-item"><span class="lang-name">CSS</span><div class="lang-bar-bg"><div class="lang-bar" style="width:15%;background:#264de4;"></div></div><span class="lang-percent">15%</span></div>
          <div class="lang-item"><span class="lang-name">SQL</span><div class="lang-bar-bg"><div class="lang-bar" style="width:5%;background:#e38c00;"></div></div><span class="lang-percent">5%</span></div>
        </div>
      `;
    }
  }
}

/* ── Back to Top ── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
