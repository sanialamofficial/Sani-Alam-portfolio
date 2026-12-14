// =========================================================
    // 1. SCROLL-REACTIVE AURORA & NEURAL CONSTELLATION ENGINE
    // =========================================================
    function initAmbientBackground() {
      const canvas = document.getElementById('bg-constellation');
      const orb1 = document.getElementById('orb-1');
      const orb2 = document.getElementById('orb-2');
      const orb3 = document.getElementById('orb-3');

      function updateScrollEffects() {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / docH));
        const bar = document.getElementById('scroll-progress-bar');
        if (bar) bar.style.width = (progress * 100).toFixed(2) + '%';

        if (orb1) orb1.style.transform = `translate3d(${progress * 140}px, ${progress * 90}px, 0)`;
        if (orb2) orb2.style.transform = `translate3d(${-progress * 160}px, ${progress * 60}px, 0)`;
        if (orb3) orb3.style.transform = `translate3d(${progress * 80}px, ${-progress * 110}px, 0)`;
      }
      let scrollTicking = false;
      window.addEventListener('scroll', () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(() => {
            updateScrollEffects();
            scrollTicking = false;
          });
        }
      }, { passive: true });
      updateScrollEffects();

      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let w = 0, h = 0;
      const mouse = { x: -9999, y: -9999 };
      const nodes = [];
      const NODE_COUNT = 26;

      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });

      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.8
        });
      }

      window.__resumeConstellation = () => requestAnimationFrame(tick);
      function tick() {
        if (window.__adminOpen) return;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;

          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 16900) {
              const dist = Math.sqrt(distSq);
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.12})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }

          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < 160) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - md / 160) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        requestAnimationFrame(tick);
      }
      tick();
    }

    // =========================================================
    // 2. BUILT-IN TECHNOLOGY & INTEREST ICON REGISTRY
    // =========================================================
    const TECH_ICON_MAP = {
      'php': { label: 'PHP', category: 'Language', anim: 'tilt', color: '#8993be', svg: '<text x="12" y="16" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">PHP</text>' },
      'javascript': { label: 'JavaScript', category: 'Language', anim: 'wave', color: '#f7df1e', svg: '<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.8" fill="none"/><text x="14" y="17" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">JS</text>' },
      'typescript': { label: 'TypeScript', category: 'Language', anim: 'pulse', color: '#3178c6', svg: '<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.8" fill="none"/><text x="13" y="17" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">TS</text>' },
      'python': { label: 'Python', category: 'Language', anim: 'zoom', color: '#3776ab', svg: '<path d="M12 3c-3 0-4 1.5-4 3.5V9h6v1H7c-2 0-4 1.2-4 4s1.5 4 4 4h2v-2.5c0-1.5 1.2-2.5 3-2.5h4c1.5 0 3-1 3-3V6.5C19 4.5 17 3 12 3z" stroke="currentColor" stroke-width="1.6" fill="none"/>' },
      'cpp': { label: 'C++', category: 'Language', anim: 'shimmer', color: '#00599c', svg: '<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" stroke-width="1.7" fill="none"/><text x="12" y="15" text-anchor="middle" font-size="8" font-weight="800" fill="currentColor">C++</text>' },
      'c': { label: 'C', category: 'Language', anim: 'float', color: '#60a5fa', svg: '<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" stroke-width="1.7" fill="none"/><text x="12" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">C</text>' },
      'java': { label: 'Java', category: 'Language', anim: 'bounce', color: '#f89820', svg: '<path d="M8 17h8M7 13h10l-1 4H8l-1-4zM12 4c1.5 2-1.5 3.5 0 5.5" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/>' },
      'csharp': { label: 'C#', category: 'Language', anim: 'tilt', color: '#9b4f96', svg: '<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" stroke-width="1.7" fill="none"/><text x="12" y="15" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor">C#</text>' },
      'r': { label: 'R', category: 'Language', anim: 'float', color: '#276dc3', svg: '<ellipse cx="12" cy="11" rx="8" ry="5" stroke="currentColor" stroke-width="1.7" fill="none"/><text x="12" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">R</text>' },
      'sql': { label: 'SQL', category: 'Language', anim: 'pulse', color: '#38bdf8', svg: '<ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" stroke="currentColor" stroke-width="1.7" fill="none"/><text x="12" y="15" text-anchor="middle" font-size="6.5" font-weight="800" fill="currentColor">SQL</text>' },
      'bash': { label: 'Bash / Shell', category: 'Language', anim: 'wave', color: '#4ade80', svg: '<rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M7 9l3 3-3 3M12 15h5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>' },
      'html5': { label: 'HTML5', category: 'Language', anim: 'bounce', color: '#e34f26', svg: '<polygon points="4,3 20,3 18.5,18 12,21 5.5,18" stroke="currentColor" stroke-width="1.8" fill="none"/><text x="12" y="14" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor">5</text>' },
      'css3': { label: 'CSS3', category: 'Language', anim: 'shimmer', color: '#264de4', svg: '<polygon points="4,3 20,3 18.5,18 12,21 5.5,18" stroke="currentColor" stroke-width="1.8" fill="none"/><text x="12" y="14" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor">CSS</text>' },
      'laravel': { label: 'Laravel', category: 'Framework', anim: 'float', color: '#ff2d20', svg: '<path d="M4 7l5-3 5 3v6l5 3v5l-5 3-5-3v-6l-5-3V7z" stroke="currentColor" stroke-width="1.8" fill="none"/>' },
      'react': { label: 'React', category: 'Framework', anim: 'spin', color: '#61dafb', svg: '<circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" stroke-width="1.5" fill="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" stroke-width="1.5" fill="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" stroke-width="1.5" fill="none"/>' },
      'nodejs': { label: 'Node.js', category: 'Framework', anim: 'pulse', color: '#68a063', svg: '<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" stroke-width="1.8" fill="none"/><text x="12" y="15" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor">JS</text>' },
      'express': { label: 'Express.js', category: 'Framework', anim: 'wave', color: '#e2e8f0', svg: '<path d="M4 16L10 8M4 8l6 8M13 12h7M16.5 8.5L20 12l-3.5 3.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>' },
      'vuejs': { label: 'Vue.js', category: 'Framework', anim: 'bounce', color: '#42b883', svg: '<polygon points="3,5 21,5 12,20" stroke="currentColor" stroke-width="1.8" fill="none"/><polygon points="7.5,5 16.5,5 12,13" stroke="currentColor" stroke-width="1.5" fill="none"/>' },
      'nextjs': { label: 'Next.js', category: 'Framework', anim: 'shimmer', color: '#f8fafc', svg: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M9 16V8l7 9V8" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/>' },
      'tailwind': { label: 'Tailwind CSS', category: 'Framework', anim: 'wave', color: '#38bdf8', svg: '<path d="M6 10c1.3-2.7 3-4 5.3-4 3.4 0 3.8 2.6 5.5 3 1.1.3 2.1-.1 3.2-1.3-1.3 2.7-3 4-5.3 4-3.4 0-3.8-2.6-5.5-3-1.1-.3-2.1.1-3.2 1.3zM2 16c1.3-2.7 3-4 5.3-4 3.4 0 3.8 2.6 5.5 3 1.1.3 2.1-.1 3.2-1.3-1.3 2.7-3 4-5.3 4-3.4 0-3.8-2.6-5.5-3-1.1-.3-2.1.1-3.2 1.3z" fill="currentColor"/>' },
      'bootstrap': { label: 'Bootstrap', category: 'Framework', anim: 'tilt', color: '#7952b3', svg: '<rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" stroke-width="1.8" fill="none"/><text x="12" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor">B</text>' },
      'pytorch': { label: 'PyTorch', category: 'Framework', anim: 'zoom', color: '#ee4c2c', svg: '<path d="M15.5 6.5A6.5 6.5 0 1 0 18.5 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="15" cy="5" r="1.5" fill="currentColor"/>' },
      'tensorflow': { label: 'TensorFlow / ML', category: 'Framework', anim: 'pulse', color: '#ff6f00', svg: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M12 8v10M8 11l4-2 4 2" stroke="currentColor" stroke-width="1.7" fill="none"/>' },
      'postgresql': { label: 'PostgreSQL', category: 'Database', anim: 'pulse', color: '#336791', svg: '<ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" stroke="currentColor" stroke-width="1.5" fill="none"/>' },
      'mongodb': { label: 'MongoDB', category: 'Database', anim: 'bounce', color: '#47a248', svg: '<path d="M12 3c3.5 4.2 5 7.8 5 11.2 0 3-2.1 5.3-5 6.8-2.9-1.5-5-3.8-5-6.8C7 10.8 8.5 7.2 12 3z" stroke="currentColor" stroke-width="1.8" fill="none"/><line x1="12" y1="10" x2="12" y2="21" stroke="currentColor" stroke-width="1.5"/>' },
      'mysql': { label: 'MySQL', category: 'Database', anim: 'float', color: '#00758f', svg: '<ellipse cx="12" cy="7" rx="7" ry="3" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M5 7v10c0 1.7 3.1 3 7 3s7-1.3 7-3V7" stroke="currentColor" stroke-width="1.8" fill="none"/>' },
      'sqlite': { label: 'SQLite', category: 'Database', anim: 'tilt', color: '#38bdf8', svg: '<rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><line x1="8" y1="9" x2="16" y2="9" stroke="currentColor" stroke-width="1.6"/><line x1="8" y1="13" x2="16" y2="13" stroke="currentColor" stroke-width="1.6"/>' },
      'redis': { label: 'Redis', category: 'Database', anim: 'zoom', color: '#dc382d', svg: '<polygon points="12,4 20,8 12,12 4,8" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4" stroke="currentColor" stroke-width="1.7" fill="none"/>' },
      'git': { label: 'Git & GitHub', category: 'Tool', anim: 'shimmer', color: '#f05032', svg: '<circle cx="7" cy="6" r="2" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="7" cy="18" r="2" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="17" cy="12" r="2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M7 8v8M9 7l6 4" stroke="currentColor" stroke-width="1.8"/>' },
      'docker': { label: 'Docker', category: 'Tool', anim: 'float', color: '#2496ed', svg: '<rect x="3" y="12" width="18" height="6" rx="2" stroke="currentColor" stroke-width="1.7" fill="none"/><rect x="6" y="8" width="3" height="3" fill="currentColor"/><rect x="10" y="8" width="3" height="3" fill="currentColor"/><rect x="14" y="8" width="3" height="3" fill="currentColor"/>' },
      'linux': { label: 'Linux', category: 'Tool', anim: 'bounce', color: '#facc15', svg: '<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M7 19c0-3 2-5 5-5s5 2 5 5" stroke="currentColor" stroke-width="1.7" fill="none"/>' },
      'aws': { label: 'AWS / Cloud', category: 'Tool', anim: 'pulse', color: '#ff9900', svg: '<path d="M6 16h11a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 7 9.5 3.5 3.5 0 0 0 6 16z" stroke="currentColor" stroke-width="1.7" fill="none"/>' },
      'postman': { label: 'Postman / REST API', category: 'Tool', anim: 'spin', color: '#ff6c37', svg: '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M9 12l6-4-2 6-4-2z" stroke="currentColor" stroke-width="1.5" fill="none"/>' },
      'jira': { label: 'Jira / Agile', category: 'Tool', anim: 'tilt', color: '#2684ff', svg: '<path d="M12 4l6 6-6 6-6-6 6-6z" stroke="currentColor" stroke-width="1.7" fill="none"/>' },
      'n8n': { label: 'n8n / Automation', category: 'Tool', anim: 'wave', color: '#ea4b71', svg: '<circle cx="6" cy="12" r="2.2" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="18" cy="7" r="2.2" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="18" cy="17" r="2.2" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M8.2 11.2L15.8 7.8M8.2 12.8l7.6 3.4" stroke="currentColor" stroke-width="1.6"/>' },
      'opengl': { label: 'OpenGL', category: 'Tool', anim: 'zoom', color: '#5586a4', svg: '<polygon points="12,3 21,19 3,19" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="14" r="2.2" fill="currentColor"/>' },
      'networking': { label: 'Computer Networking', category: 'Networking', anim: 'pulse', color: '#38bdf8', svg: '<circle cx="12" cy="5" r="2" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="5" cy="18" r="2" stroke="currentColor" stroke-width="1.7" fill="none"/><circle cx="19" cy="18" r="2" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M12 7v5M12 12l-6 4M12 12l6 4" stroke="currentColor" stroke-width="1.7"/>' },
      'cisco': { label: 'Cisco Networking', category: 'Networking', anim: 'wave', color: '#049fd9', svg: '<path d="M4 14v-3M8 16V8M12 17V6M16 16V8M20 14v-3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' },
      'wireshark': { label: 'Packet Analysis', category: 'Networking', anim: 'shimmer', color: '#38bdf8', svg: '<path d="M4 17c3-7 7-11 11-11-1 4 1 7 5 11H4z" stroke="currentColor" stroke-width="1.7" fill="none"/>' },
      'security': { label: 'Network Security', category: 'Networking', anim: 'tilt', color: '#22c55e', svg: '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M9.5 12l2 2 3.5-4" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/>' },
      'troubleshooting': { label: 'Software Troubleshooting', category: 'Troubleshooting', anim: 'spin', color: '#f59e0b', svg: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.7-2.7 2-2.6z" stroke="currentColor" stroke-width="1.7" fill="none"/>' },
      'hardware': { label: 'PC Hardware & Diagnostics', category: 'Troubleshooting', anim: 'pulse', color: '#60a5fa', svg: '<rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke="currentColor" stroke-width="1.6"/>' },
      'os_admin': { label: 'OS & System Support', category: 'Troubleshooting', anim: 'float', color: '#34d399', svg: '<rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M8 20h8M12 17v3" stroke="currentColor" stroke-width="1.7"/>' },
      'qa_testing': { label: 'QA & Debugging', category: 'Troubleshooting', anim: 'bounce', color: '#a78bfa', svg: '<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M12 3v3M12 18v3M5 7l3 2M16 15l3 2M5 17l3-2M16 9l3-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' }
    };

    const SKILL_ANIMATIONS = [
      { id: 'float', label: 'Floating Wave' },
      { id: 'pulse', label: 'Cyan Pulse Glow' },
      { id: 'bounce', label: 'Elastic Pop' },
      { id: 'tilt', label: '3D Perspective Tilt' },
      { id: 'spin', label: 'Orbiting Icon' },
      { id: 'wave', label: 'Horizontal Drift' },
      { id: 'zoom', label: 'Spring Zoom' },
      { id: 'shimmer', label: 'Border Shimmer' }
    ];

    const INTEREST_ICONS = ['cpu', 'brain-circuit', 'code-2', 'layers', 'sparkles', 'globe', 'camera', 'gamepad-2', 'book-open', 'music'];

    // =========================================================
    // 3. INITIAL STATE
    // =========================================================
    const DEFAULT_STATE = JSON.parse(JSON.stringify(window.__INITIAL_STATE__));
    let state = JSON.parse(JSON.stringify(window.__INITIAL_STATE__));
    state.quotes = state.quotes || [];

    async function saveState() {
      try {
        const res = await fetch('/api/admin/state', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ state })
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          if (res.status === 401) showToast('Session expired — please unlock Owner Panel again.');
          else if (res.status === 413) showToast('Save failed: total upload size exceeds 4.5MB Vercel limit. Use smaller PDFs/images.');
          else showToast(data.error || `Save failed (${res.status}) — changes not persisted.`);
          return false;
        }
        return true;
      } catch (e) {
        console.error('Save error:', e);
        showToast('Network error saving changes.');
        return false;
      }
    }

    let activeSkillFilter = 'All';
    let activeCertFilter = 'All';
    let currentCertPage = 0;
    let activeAdminTab = 'profile';
    let pendingOtp = null;
    let pendingCertFile = { dataUrl: '', mediaType: '' };

    // =========================================================
    // 4. RENDER PUBLIC PORTFOLIO
    // =========================================================
    function renderAll() {
      document.getElementById('nav-brand-name').textContent = state.home.name;
      document.getElementById('footer-name').textContent = state.home.name;
      document.getElementById('home-name').textContent = state.home.name;
      document.getElementById('home-badge').textContent = state.home.badge;
      const cvBtn = document.getElementById('home-download-cv-btn');
      if (cvBtn) {
        if (state.home.cvUrl) {
          cvBtn.href = state.home.cvUrl;
          cvBtn.setAttribute('download', state.home.cvFileName || 'Sani_Alam_CV.pdf');
          cvBtn.onclick = null;
        } else {
          cvBtn.href = '#home';
          cvBtn.removeAttribute('download');
          cvBtn.onclick = (e) => {
            e.preventDefault();
            showToast('CV is not uploaded yet.');
          };
        }
      }
      const sumLines = String(state.home.summary || '').split('\n').filter(Boolean);
      document.getElementById('home-summary').innerHTML = sumLines.map((line, idx) =>
        idx === 0
          ? `<p class="sm:whitespace-nowrap">${escapeHtml(line)}</p>`
          : `<p class="w-0 min-w-full text-justify">${escapeHtml(line)}</p>`
      ).join('');
      const aboutImg = document.getElementById('about-hero-img');
      const aboutEmpty = document.getElementById('about-img-empty');
      if (state.about.heroImage) {
        aboutImg.src = state.about.heroImage;
        aboutImg.classList.remove('hidden');
        aboutEmpty.classList.add('hidden');
        aboutEmpty.classList.remove('flex');
      } else {
        aboutImg.removeAttribute('src');
        aboutImg.classList.add('hidden');
        aboutEmpty.classList.remove('hidden');
        aboutEmpty.classList.add('flex');
      }
      document.getElementById('about-bio').textContent = state.about.bio;

      const eduGrid = document.getElementById('education-grid');
      if (eduGrid) {
        eduGrid.innerHTML = (state.about.educations || []).map((ed, idx) => {
          const dept = ed.groupDept || ed.focus || '';
          const gpa = ed.gpa || '';
          const dirClass = idx % 3 === 0 ? 'reveal-left' : (idx % 3 === 2 ? 'reveal-right' : '');
          return `
            <article style="transition-delay: ${(idx % 3) * 60}ms" class="reveal ${dirClass} glass-card rounded-2xl p-5 flex flex-col justify-between gap-3">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400 flex items-center justify-center shrink-0">
                    <i data-lucide="graduation-cap" class="w-4 h-4"></i>
                  </span>
                  <div class="flex items-center gap-1.5 flex-wrap justify-end">
                    ${gpa ? `<span class="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-[11px] font-mono-code font-semibold text-sky-300">GPA: ${escapeHtml(gpa)}</span>` : ''}
                    ${ed.period ? `<span class="px-2.5 py-0.5 rounded-full bg-slate-900/90 border border-slate-700 text-[11px] font-mono-code text-slate-300">${escapeHtml(ed.period)}</span>` : ''}
                  </div>
                </div>
                <h3 class="text-base sm:text-lg font-bold text-white leading-snug">${escapeHtml(ed.degree)}</h3>
                <p class="text-xs sm:text-sm text-sky-300 font-medium leading-snug">${escapeHtml(ed.institution)}</p>
              </div>
              ${dept ? `
                <div class="pt-2.5 border-t border-slate-800/80">
                  <p class="text-[11px] text-slate-300"><span class="text-slate-400 font-mono-code uppercase text-[10px] mr-1.5">Specialization:</span>${escapeHtml(dept)}</p>
                </div>` : ''}
            </article>
          `;
        }).join('');
      }

      document.getElementById('about-interests-list').innerHTML = state.about.interests.map(i => `
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-400/25 text-[10px] text-sky-200">
          <i data-lucide="${escapeHtml(i.icon || 'sparkles')}" class="w-3.5 h-3.5 text-sky-400"></i>
          <span>${escapeHtml(i.name)}</span>
        </span>
      `).join('');

      document.getElementById('about-hobbies-list').innerHTML = state.about.hobbies.map(h => `
        <span class="px-2 py-0.5 rounded-md bg-blue-500/15 border border-blue-400/30 text-[10px] text-blue-200">${escapeHtml(h)}</span>
      `).join('');

      if (!Array.isArray(state.certifications)) state.certifications = [];
      renderSkills();
      renderProjects();
      renderCertifications();
      renderContacts();
      refreshIcons();
      observeReveals();
    }

    function renderSkills() {
      const filtered = activeSkillFilter === 'All'
        ? state.skills
        : state.skills.filter(s => s.category === activeSkillFilter);

      document.getElementById('skills-grid').innerHTML = filtered.map((sk, idx) => {
        const iconObj = TECH_ICON_MAP[sk.techKey] || TECH_ICON_MAP['php'];
        return `
          <div style="transition-delay: ${(idx % 5) * 45}ms" class="reveal ${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} glass-card skill-box skill-anim-${escapeHtml(sk.anim)} rounded-2xl p-3 flex flex-col items-center text-center gap-2 cursor-default">
            <div class="skill-icon-wrap w-10 h-10 rounded-xl flex items-center justify-center bg-slate-950/90 border border-sky-500/25" style="color: ${iconObj.color}">
              <svg viewBox="0 0 24 24" class="w-6 h-6">${iconObj.svg}</svg>
            </div>
            <div>
              <h4 class="font-semibold text-sm sm:text-base text-white leading-tight">${escapeHtml(sk.name)}</h4>
              <p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(sk.category)}</p>
            </div>
          </div>
        `;
      }).join('');
    }

    let activeProjectIndex = 0;

    function getCoverflowOffset(idx, active, total) {
      let diff = idx - active;
      if (total > 1) {
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
      }
      return diff;
    }

    function updateProjectCoverflow() {
      const visibleProjects = state.projects.filter(p => p.showProject);
      const total = visibleProjects.length;
      if (total === 0) return;
      if (activeProjectIndex >= total) activeProjectIndex = 0;
      if (activeProjectIndex < 0) activeProjectIndex = total - 1;

      const rangeLabel = document.getElementById('proj-range-label');
      if (rangeLabel) {
        rangeLabel.textContent = `${String(activeProjectIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }

      const pillsWrap = document.getElementById('proj-pill-tabs');
      document.querySelectorAll('#proj-pill-tabs button[data-proj-idx]').forEach(btn => {
        const i = Number(btn.dataset.projIdx);
        const isActive = i === activeProjectIndex;
        btn.className = isActive
          ? 'shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-400 text-slate-950 shadow-lg shadow-sky-500/25 transition-all duration-200'
          : 'shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#04091a]/90 border border-slate-700/80 text-slate-300 hover:border-sky-400/60 hover:text-white transition-all duration-200';
        if (isActive && pillsWrap) {
          const targetLeft = btn.offsetLeft - (pillsWrap.clientWidth / 2) + (btn.offsetWidth / 2);
          pillsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      });

      document.querySelectorAll('#projects-grid .proj-coverflow-card').forEach(card => {
        const idx = Number(card.dataset.projIdx);
        const diff = getCoverflowOffset(idx, activeProjectIndex, total);
        const abs = Math.abs(diff);

        let tx = '0%', scale = 1, opacity = 1, z = 30, pe = 'auto';
        if (diff === 0) {
          tx = '0%'; scale = 1; opacity = 1; z = 30; pe = 'auto';
          card.style.borderColor = 'rgba(56, 189, 248, 0.65)';
          card.style.boxShadow = '0 24px 54px -14px rgba(2, 6, 23, 0.9), 0 0 28px -8px rgba(56, 189, 248, 0.3)';
          card.style.cursor = 'default';
        } else if (abs === 1) {
          tx = `${diff * 62}%`; scale = 0.84; opacity = 0.72; z = 20; pe = 'auto';
          card.style.borderColor = 'rgba(59, 130, 246, 0.25)';
          card.style.boxShadow = '0 14px 36px -12px rgba(0, 0, 0, 0.75)';
          card.style.cursor = 'pointer';
        } else if (abs === 2 && total >= 5) {
          tx = `${diff * 54}%`; scale = 0.68; opacity = 0.34; z = 10; pe = 'auto';
          card.style.borderColor = 'rgba(59, 130, 246, 0.16)';
          card.style.boxShadow = '0 10px 24px -12px rgba(0, 0, 0, 0.6)';
          card.style.cursor = 'pointer';
        } else {
          tx = `${diff > 0 ? 120 : -120}%`; scale = 0.55; opacity = 0; z = 0; pe = 'none';
        }

        card.style.transform = `translate3d(${tx}, 0, 0) scale(${scale})`;
        card.style.opacity = String(opacity);
        card.style.zIndex = String(z);
        card.style.pointerEvents = pe;

        card.querySelectorAll('.proj-card-actions a').forEach(a => {
          a.style.pointerEvents = diff === 0 ? 'auto' : 'none';
        });
      });
    }

    function renderProjects() {
      const visibleProjects = state.projects.filter(p => p.showProject);
      const grid = document.getElementById('projects-grid');
      const pillsWrap = document.getElementById('proj-pill-tabs');
      const controls = document.getElementById('projects-controls');

      if (visibleProjects.length === 0) {
        grid.innerHTML = `<div class="text-center text-slate-400 text-sm py-12">No projects published yet.</div>`;
        if (pillsWrap) pillsWrap.innerHTML = '';
        if (controls) controls.classList.add('hidden');
        return;
      }

      if (activeProjectIndex >= visibleProjects.length) activeProjectIndex = 0;
      if (controls) controls.classList.toggle('hidden', visibleProjects.length <= 1);

      if (pillsWrap) {
        pillsWrap.innerHTML = visibleProjects.map((p, idx) => {
          const shortTitle = p.title.length > 24 ? p.title.slice(0, 22).trim() + '…' : p.title;
          return `<button type="button" data-proj-idx="${idx}">${escapeHtml(shortTitle)}</button>`;
        }).join('');
        pillsWrap.querySelectorAll('button[data-proj-idx]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeProjectIndex = Number(btn.dataset.projIdx);
            updateProjectCoverflow();
          });
        });
      }

      grid.innerHTML = visibleProjects.map((p, idx) => {
        const globalNum = String(idx + 1).padStart(2, '0');
        const stackList = Array.isArray(p.stack)
          ? p.stack.filter(Boolean)
          : String(p.stack || '').split(',').map(s => s.trim()).filter(Boolean);
        return `
          <article data-proj-idx="${idx}" class="proj-coverflow-card glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[300px]">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div class="space-y-1">
                  <span class="inline-block text-[10px] font-mono-code text-sky-400/90 tracking-wider">PROJECT ${globalNum}</span>
                  <h3 class="text-base sm:text-lg font-bold text-white leading-snug">${escapeHtml(p.title)}</h3>
                </div>
                <span class="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-400/20 shrink-0"><i data-lucide="folder-git-2" class="w-4 h-4"></i></span>
              </div>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${escapeHtml(p.description)}</p>
              ${stackList.length ? `
                <div class="pt-1 space-y-1.5">
                  <p class="text-[10px] font-mono-code uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <i data-lucide="layers" class="w-3 h-3 text-sky-400"></i>
                    <span>Tech Stack</span>
                  </p>
                  <div class="flex flex-wrap gap-1.5">
                    ${stackList.map(t => `<span class="px-2.5 py-0.5 rounded-md bg-sky-500/10 border border-sky-400/30 text-[11px] font-mono-code text-sky-200">${escapeHtml(t)}</span>`).join('')}
                  </div>
                </div>` : ''}
            </div>
            <div class="proj-card-actions flex flex-wrap items-center gap-2.5 pt-3 border-t border-slate-800/80">
              ${p.showLive && p.liveUrl ? `
                <a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 text-slate-950 font-bold text-xs hover:opacity-95 transition">
                  <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                  <span>Live Site</span>
                </a>` : ''}
              ${p.showGit && p.gitUrl ? `
                <a href="${escapeHtml(p.gitUrl)}" target="_blank" rel="noopener noreferrer" class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#04091a] text-slate-200 border border-blue-400/35 font-semibold text-xs hover:border-sky-400 hover:text-sky-300 transition">
                  <i data-lucide="github" class="w-3.5 h-3.5"></i>
                  <span>Git Repo</span>
                </a>` : ''}
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('.proj-coverflow-card').forEach(card => {
        card.addEventListener('click', () => {
          const idx = Number(card.dataset.projIdx);
          if (idx !== activeProjectIndex) {
            activeProjectIndex = idx;
            updateProjectCoverflow();
          }
        });
      });

      updateProjectCoverflow();
    }

    function getCertsPerPage() {
      if (window.innerWidth >= 1024) return 4;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function isPdfMedia(c) {
      const u = String(c.fileUrl || '');
      return c.mediaType === 'pdf' || u.startsWith('data:application/pdf') || u.toLowerCase().endsWith('.pdf');
    }

    async function renderPdfPagesToContainer(fileUrl, container, maxWidth = 760, singlePage = false) {
      if (!window.pdfjsLib || !fileUrl) return;
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      try {
        const loadingTask = window.pdfjsLib.getDocument(fileUrl);
        const pdf = await loadingTask.promise;
        const pageCount = singlePage ? 1 : pdf.numPages;
        container.innerHTML = '';
        for (let pNum = 1; pNum <= pageCount; pNum++) {
          const page = await pdf.getPage(pNum);
          const unscaled = page.getViewport({ scale: 1 });
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const scale = (maxWidth / unscaled.width) * dpr;
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(viewport.width);
          canvas.height = Math.round(viewport.height);
          canvas.className = singlePage
            ? 'w-full h-full object-contain bg-white rounded-lg select-none pointer-events-none'
            : 'max-w-full max-h-[68vh] w-auto h-auto rounded-lg bg-white shadow-xl select-none';
          canvas.setAttribute('oncontextmenu', 'return false');
          const ctx = canvas.getContext('2d');
          await page.render({ canvasContext: ctx, viewport }).promise;
          container.appendChild(canvas);
        }
      } catch (err) {
        container.innerHTML = '<p class="text-xs text-slate-400 py-6">Could not render certificate preview.</p>';
      }
    }

    function renderCertifications(forceVisible = false) {
      const list = (state.certifications || []).filter(c => c.showCert !== false);
      const filtered = activeCertFilter === 'All'
        ? list
        : list.filter(c => (c.type || 'Certification') === activeCertFilter);

      const perPage = getCertsPerPage();
      const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (currentCertPage >= totalPages) currentCertPage = totalPages - 1;
      if (currentCertPage < 0) currentCertPage = 0;

      const start = currentCertPage * perPage;
      const pageItems = filtered.slice(start, start + perPage);
      const grid = document.getElementById('certifications-grid');
      if (!grid) return;

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full glass-card rounded-2xl p-8 text-center text-slate-400 text-xs sm:text-sm">No certifications or badges added yet. Add them anytime from the Owner Panel.</div>`;
      } else {
        grid.innerHTML = pageItems.map((c, idx) => {
          const pdf = isPdfMedia(c);
          const hasFile = Boolean(c.fileUrl);
          const metaParts = [c.issueDate, c.certId ? `ID: ${c.certId}` : ''].filter(Boolean).join(' · ');
          return `
            <article style="transition-delay: ${(idx % 4) * 45}ms" class="reveal ${forceVisible ? 'visible ' : ''}${idx % 2 === 0 ? 'reveal-left' : 'reveal-right'} glass-card rounded-2xl p-3.5 flex flex-col justify-between gap-2.5">
              <div onclick="openCertLightbox('${escapeHtml(c.id)}')" class="relative h-32 rounded-xl overflow-hidden bg-[#060f24] border border-sky-500/20 flex items-center justify-center cursor-pointer group select-none" oncontextmenu="return false">
                ${pdf && hasFile ? `
                  <div id="cert-thumb-pdf-${escapeHtml(c.id)}" class="w-full h-full flex items-center justify-center bg-white/95 p-1">
                    <span class="text-[10px] font-mono-code text-slate-600">Loading preview...</span>
                  </div>
                ` : hasFile ? `
                  <img src="${escapeHtml(c.fileUrl)}" alt="${escapeHtml(c.title)}" draggable="false" oncontextmenu="return false" class="w-full h-full object-contain bg-white/95 p-1 group-hover:scale-105 transition duration-300 select-none" />
                ` : `
                  <div class="flex flex-col items-center justify-center gap-1 text-sky-400/70">
                    <i data-lucide="award" class="w-7 h-7"></i>
                    <span class="text-[10px] font-mono-code">${escapeHtml(c.type || 'Credential')}</span>
                  </div>
                `}
                <button type="button" onclick="event.stopPropagation(); openCertLightbox('${escapeHtml(c.id)}')" class="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/90 border border-white/15 text-[10px] font-semibold text-white hover:bg-sky-400 hover:text-slate-950 transition shadow">
                  <i data-lucide="maximize-2" class="w-2.5 h-2.5"></i>
                  <span>Enlarge</span>
                </button>
              </div>

              <div class="space-y-0.5 min-w-0">
                <p class="text-[9px] font-mono-code uppercase tracking-wider text-sky-400 truncate">${escapeHtml(c.category || c.type || 'Certification')}</p>
                <h3 class="text-xs sm:text-[13px] font-bold text-white leading-tight line-clamp-1" title="${escapeHtml(c.title)}">${escapeHtml(c.title)}</h3>
                <p class="text-[11px] text-slate-300 truncate">${escapeHtml(c.issuer || '')}</p>
                ${metaParts ? `<p class="text-[10px] font-mono-code text-slate-400 truncate">${escapeHtml(metaParts)}</p>` : ''}
              </div>

              ${c.credentialUrl ? `
                <div class="pt-1 border-t border-slate-800/80">
                  <a href="${escapeHtml(c.credentialUrl)}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-400/40 text-[10px] font-semibold text-sky-300 hover:bg-sky-400 hover:text-slate-950 transition">
                    <span>View Credential</span>
                    <i data-lucide="external-link" class="w-3 h-3"></i>
                  </a>
                </div>` : ''}
            </article>
          `;
        }).join('');

        pageItems.forEach(c => {
          if (isPdfMedia(c) && c.fileUrl) {
            const thumbBox = document.getElementById(`cert-thumb-pdf-${c.id}`);
            if (thumbBox) renderPdfPagesToContainer(c.fileUrl, thumbBox, 320, true);
          }
        });
      }

      const controls = document.getElementById('cert-page-controls');
      const prevBtn = document.getElementById('cert-prev-btn');
      const nextBtn = document.getElementById('cert-next-btn');
      const label = document.getElementById('cert-page-label');
      if (controls && prevBtn && nextBtn && label) {
        if (totalPages <= 1) {
          controls.classList.add('hidden');
          controls.classList.remove('flex');
        } else {
          controls.classList.remove('hidden');
          controls.classList.add('flex');
          label.textContent = `${currentCertPage + 1} / ${totalPages}`;
          prevBtn.disabled = currentCertPage === 0;
          nextBtn.disabled = currentCertPage >= totalPages - 1;
        }
      }
    }

    window.openCertLightbox = (id) => {
      const c = (state.certifications || []).find(x => x.id === id);
      if (!c) return;
      const modal = document.getElementById('cert-lightbox-modal');
      const body = document.getElementById('cert-modal-body');
      const idBadge = document.getElementById('cert-modal-id-badge');
      const titleEl = document.getElementById('cert-modal-title');
      const issuerEl = document.getElementById('cert-modal-issuer');
      const dateEl = document.getElementById('cert-modal-date');
      const credLink = document.getElementById('cert-modal-cred-link');

      titleEl.textContent = c.title || 'Certification';
      issuerEl.textContent = c.issuer || c.type || '';
      dateEl.textContent = c.issueDate ? `· ${c.issueDate}` : '';
      if (c.certId) {
        idBadge.textContent = `Certificate ID: ${c.certId}`;
        idBadge.classList.remove('hidden');
      } else {
        idBadge.classList.add('hidden');
      }

      if (c.credentialUrl) {
        credLink.href = c.credentialUrl;
        credLink.classList.remove('hidden');
      } else {
        credLink.classList.add('hidden');
      }

      const pdf = isPdfMedia(c);
      if (pdf && c.fileUrl) {
        body.innerHTML = `<div id="cert-pdf-viewer" class="flex flex-col items-center gap-3 w-full" oncontextmenu="return false"><p class="text-xs text-slate-400 py-12">Rendering certificate...</p></div>`;
        const viewer = document.getElementById('cert-pdf-viewer');
        renderPdfPagesToContainer(c.fileUrl, viewer, 780, false);
      } else if (c.fileUrl) {
        body.innerHTML = `<img src="${escapeHtml(c.fileUrl)}" alt="${escapeHtml(c.title)}" draggable="false" oncontextmenu="return false" class="max-w-full max-h-[68vh] object-contain rounded-lg bg-white p-1 shadow-xl select-none" />`;
      } else {
        body.innerHTML = `<div class="py-16 text-center text-slate-400 text-sm">No certificate image or PDF uploaded for this credential yet.</div>`;
      }

      modal.classList.remove('hidden');
      refreshIcons();
    };

    window.closeCertLightbox = () => {
      document.getElementById('cert-lightbox-modal')?.classList.add('hidden');
      const body = document.getElementById('cert-modal-body');
      if (body) body.innerHTML = '';
    };

    function renderContacts() {
      document.getElementById('contact-links-list').innerHTML = state.contacts.map((c, idx) => `
        <a href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer" style="transition-delay: ${idx * 55}ms" class="reveal reveal-left glass-card rounded-xl p-2.5 sm:p-3 flex items-center justify-between group">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-400 flex items-center justify-center group-hover:scale-110 transition">
              <i data-lucide="${escapeHtml(c.icon || 'link')}" class="w-4 h-4"></i>
            </span>
            <div>
              <p class="text-[10px] font-mono-code text-slate-400 leading-tight">${escapeHtml(c.platform)}</p>
              <p class="text-xs sm:text-sm font-semibold text-white group-hover:text-sky-300 transition leading-tight">${escapeHtml(c.label)}</p>
            </div>
          </div>
          <i data-lucide="arrow-up-right" class="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition"></i>
        </a>
      `).join('');
    }

    // =========================================================
    // 5. ADMIN CMS RENDERER & HANDLERS
    // =========================================================
    function renderAdminContent() {
      const container = document.getElementById('admin-content');

      if (activeAdminTab === 'profile') {
        container.innerHTML = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="space-y-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
              <h4 class="font-bold text-white text-sm">Home Section</h4>
              <div><label class="text-xs text-slate-400">Name</label><input id="adm-name" value="${escapeHtml(state.home.name)}" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"/></div>
              <div><label class="text-xs text-slate-400">Availability Badge</label><input id="adm-badge" value="${escapeHtml(state.home.badge)}" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"/></div>
              <div><label class="text-xs text-slate-400">Home Summary (Press Enter for a new line)</label><textarea id="adm-summary" rows="3" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white">${escapeHtml(state.home.summary)}</textarea></div>
              <div>
                <label class="text-xs text-slate-400">About Me Hero Image (Upload, URL, or Delete)</label>
                <div class="flex gap-2 mt-1">
                  <input id="adm-about-url" value="${escapeHtml(state.about.heroImage ? (state.about.heroImage.startsWith('data:') ? '[Uploaded Image]' : state.about.heroImage) : '')}" placeholder="Image URL or upload..." class="flex-1 min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  <label class="px-3 py-2 rounded-lg bg-slate-800 text-xs text-sky-300 cursor-pointer hover:bg-slate-700 shrink-0">Upload<input type="file" accept="image/*" class="hidden" onchange="handleImgUpload(event, 'aboutHero')"/></label>
                  <button type="button" onclick="deleteAboutImage()" class="px-3 py-2 rounded-lg bg-rose-500/20 text-rose-300 text-xs hover:bg-rose-500 hover:text-white transition shrink-0">Delete</button>
                </div>
              </div>
              <div class="p-3 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <label class="text-xs font-semibold text-sky-400">CV / Resume PDF (Home Download Button)</label>
                  <span class="text-[10px] font-mono-code ${state.home.cvUrl ? 'text-emerald-400' : 'text-slate-500'}">${state.home.cvUrl ? escapeHtml(state.home.cvFileName || 'CV.pdf') : 'No CV uploaded'}</span>
                </div>
                <div class="flex gap-2">
                  <label class="flex-1 text-center px-3 py-2 rounded-lg bg-sky-500/15 border border-sky-400/35 text-xs font-semibold text-sky-300 cursor-pointer hover:bg-sky-400 hover:text-slate-950 transition">
                    ${state.home.cvUrl ? 'Replace CV (PDF)' : 'Upload CV (PDF)'}
                    <input type="file" accept="application/pdf,.pdf" class="hidden" onchange="handleCvUpload(event)"/>
                  </label>
                  ${state.home.cvUrl ? `<button type="button" onclick="deleteCv()" class="px-3 py-2 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-semibold hover:bg-rose-500 hover:text-white transition shrink-0">Delete CV</button>` : ''}
                </div>
              </div>
              <button onclick="saveProfileBasic()" class="w-full py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold text-xs hover:bg-sky-300">Save Home & Bio</button>
            </div>

            <div class="space-y-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
              <h4 class="font-bold text-white text-sm">About Me Bio, Education, Interests & Hobbies</h4>
              <div><label class="text-xs text-slate-400">Who I Am & What I Do</label><textarea id="adm-bio" rows="3" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white">${escapeHtml(state.about.bio)}</textarea></div>
              <div>
                <label class="text-xs text-slate-400">Hobbies (comma-separated)</label>
                <input id="adm-hobbies" value="${escapeHtml(state.about.hobbies.join(', '))}" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white"/>
              </div>
              <div class="pt-2 border-t border-slate-800 space-y-2">
                <p class="text-xs font-semibold text-sky-400">Add Interest with Icon</p>
                <div class="flex gap-2">
                  <input id="new-int-name" placeholder="e.g. Cloud Architecture" class="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  <select id="new-int-icon" class="px-2 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white">
                    ${INTEREST_ICONS.map(ic => `<option value="${ic}">${ic}</option>`).join('')}
                  </select>
                  <button onclick="addInterest()" class="px-3 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold">Add</button>
                </div>
                <div class="flex flex-wrap gap-1.5 pt-1">
                  ${state.about.interests.map(i => `
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 text-xs text-slate-200">
                      ${escapeHtml(i.name)} (${escapeHtml(i.icon)})
                      <button onclick="deleteInterest('${i.id}')" class="text-rose-400 hover:text-rose-300 ml-1">×</button>
                    </span>
                  `).join('')}
                </div>
              </div>
              <div class="pt-3 border-t border-slate-800 space-y-3">
                <p class="text-xs font-semibold text-sky-400">Education (Add, Edit, or Delete)</p>
                <div class="p-3 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2.5">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div class="min-w-0">
                      <label class="block text-[10px] text-slate-400 mb-1">Degree Name</label>
                      <input id="new-edu-deg" placeholder="e.g. B.Sc. in CSE / HSC" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                    </div>
                    <div class="min-w-0">
                      <label class="block text-[10px] text-slate-400 mb-1">Institute Name</label>
                      <input id="new-edu-inst" placeholder="e.g. AIUB / College" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                    </div>
                    <div class="min-w-0">
                      <label class="block text-[10px] text-slate-400 mb-1">Group / Dept</label>
                      <input id="new-edu-dept" placeholder="e.g. Science / CSE" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                    </div>
                    <div class="min-w-0">
                      <label class="block text-[10px] text-slate-400 mb-1">GPA / CGPA</label>
                      <input id="new-edu-gpa" placeholder="e.g. 3.85 / 4.00" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                    </div>
                    <div class="min-w-0">
                      <label class="block text-[10px] text-slate-400 mb-1">Year / Status</label>
                      <input id="new-edu-per" placeholder="e.g. 2021 / Final Year" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                    </div>
                    <div class="flex items-end min-w-0">
                      <button onclick="addEducation()" class="w-full py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 transition">Add Education</button>
                    </div>
                  </div>
                </div>

                <div class="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  ${state.about.educations.map((ed, idx) => `
                    <div class="p-3 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2">
                      <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-800/80">
                        <span class="text-[11px] font-semibold text-sky-300 truncate">#${idx + 1} · ${escapeHtml(ed.degree)}</span>
                        <div class="flex items-center gap-1.5 shrink-0">
                          <button onclick="updateEducation('${ed.id}')" class="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 text-[11px] font-semibold hover:bg-sky-500 hover:text-slate-950 transition">Save</button>
                          <button onclick="deleteEducation('${ed.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-[11px] font-semibold hover:bg-rose-500 hover:text-white transition">Delete</button>
                        </div>
                      </div>
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div class="min-w-0">
                          <label class="block text-[10px] text-slate-500 mb-0.5">Degree Name</label>
                          <input id="ed-deg-${ed.id}" value="${escapeHtml(ed.degree)}" class="w-full min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                        </div>
                        <div class="min-w-0">
                          <label class="block text-[10px] text-slate-500 mb-0.5">Institute</label>
                          <input id="ed-inst-${ed.id}" value="${escapeHtml(ed.institution)}" class="w-full min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                        </div>
                        <div class="min-w-0">
                          <label class="block text-[10px] text-slate-500 mb-0.5">Group / Dept</label>
                          <input id="ed-dept-${ed.id}" value="${escapeHtml(ed.groupDept || ed.focus || '')}" class="w-full min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                        </div>
                        <div class="grid grid-cols-2 gap-2 min-w-0">
                          <div class="min-w-0">
                            <label class="block text-[10px] text-slate-500 mb-0.5">GPA / CGPA</label>
                            <input id="ed-gpa-${ed.id}" value="${escapeHtml(ed.gpa || '')}" placeholder="GPA" class="w-full min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                          </div>
                          <div class="min-w-0">
                            <label class="block text-[10px] text-slate-500 mb-0.5">Year / Status</label>
                            <input id="ed-per-${ed.id}" value="${escapeHtml(ed.period || '')}" placeholder="Year" class="w-full min-w-0 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                          </div>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (activeAdminTab === 'skills') {
        container.innerHTML = `
          <div class="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-4">
            <div>
              <h4 class="font-bold text-white text-sm">Add New Skill (Dedicated Icon & Animation Auto-Assigned)</h4>
              <p class="text-[11px] text-slate-400 mt-0.5">Select a skill below—its dedicated icon, category, and animation are assigned automatically.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Select Skill</label>
                <select id="new-sk-tech" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400" onchange="const t = TECH_ICON_MAP[this.value]; if (t) { document.getElementById('new-sk-name').value = t.label; document.getElementById('new-sk-cat').value = t.category; }">
                  ${Object.entries(TECH_ICON_MAP).map(([k, v]) => `<option value="${k}">${v.category} — ${v.label}</option>`).join('')}
                </select>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Display Name</label>
                <input id="new-sk-name" value="PHP" placeholder="Display Name" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Category</label>
                <select id="new-sk-cat" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400">
                  <option value="Language">Language</option>
                  <option value="Framework">Framework</option>
                  <option value="Database">Database</option>
                  <option value="Tool">Tool</option>
                  <option value="Networking">Networking</option>
                  <option value="Troubleshooting">Troubleshooting</option>
                </select>
              </div>
            </div>
            <button onclick="addSkill()" class="px-5 py-2 rounded-xl bg-sky-400 text-slate-950 font-bold text-xs hover:bg-sky-300 transition">Add Skill to Site</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${state.skills.map(sk => `
              <div class="p-3.5 rounded-xl bg-[#04091a]/85 border border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <p class="text-sm font-semibold text-white">${escapeHtml(sk.name)}</p>
                  <p class="text-[11px] text-slate-400">${escapeHtml(sk.category)} · Anim: ${escapeHtml(sk.anim)}</p>
                </div>
                <button onclick="deleteSkill('${sk.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs hover:bg-rose-500 hover:text-white">Delete</button>
              </div>
            `).join('')}
          </div>
        `;
      } else if (activeAdminTab === 'projects') {
        container.innerHTML = `
          <div class="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 class="font-bold text-white text-sm">Add New Project</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Project Title</label>
                <input id="new-pr-title" placeholder="e.g. SkyFlow AI CRM" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Tech Stack (comma-separated)</label>
                <input id="new-pr-stack" placeholder="e.g. React, Node.js, PostgreSQL" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Live Demo URL</label>
                <input id="new-pr-live" placeholder="https://..." class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">GitHub Repo URL</label>
                <input id="new-pr-git" placeholder="https://github.com/..." class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
            </div>
            <div class="min-w-0">
              <label class="block text-[10px] text-slate-400 mb-1">Description</label>
              <textarea id="new-pr-desc" rows="2" placeholder="Short project description..." class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"></textarea>
            </div>
            <button onclick="addProject()" class="px-5 py-2 rounded-xl bg-sky-400 text-slate-950 font-bold text-xs hover:bg-sky-300 transition">Add Project</button>
          </div>
          <div class="space-y-3" id="admin-projects-list">
            <div class="flex items-center justify-between px-1">
              <p class="text-xs font-semibold text-sky-400">Rank & Edit Projects (Drag ⠿ handle or use ↑ ↓ for 1st → Last order)</p>
              <span class="text-[11px] font-mono-code text-slate-400">${state.projects.length} total</span>
            </div>
            ${state.projects.map((p, idx) => `
              <div data-proj-admin-idx="${idx}"
                   ondragover="handleProjDragOver(event)"
                   ondragenter="handleProjDragEnter(event)"
                   ondragleave="handleProjDragLeave(event)"
                   ondrop="handleProjDrop(event, ${idx})"
                   ondragend="handleProjDragEnd(event)"
                   class="admin-proj-item p-4 rounded-2xl bg-[#04091a]/85 border border-slate-800 space-y-3 transition-all duration-150">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                  <div class="flex items-center gap-2 min-w-0">
                    <span onmousedown="enableProjDrag(this)" onmouseup="disableProjDrag(this)" title="Drag to reorder" class="proj-drag-handle inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-300 hover:text-sky-300 hover:border-sky-400/50 cursor-grab active:cursor-grabbing select-none shrink-0">
                      <i data-lucide="grip-vertical" class="w-3.5 h-3.5"></i>
                      <span class="text-[11px] font-mono-code font-bold">#${idx + 1}</span>
                    </span>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" onclick="moveProjectRank(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up" class="p-1 rounded-md bg-slate-800 text-slate-300 hover:text-sky-300 disabled:opacity-30 disabled:pointer-events-none"><i data-lucide="arrow-up" class="w-3.5 h-3.5"></i></button>
                      <button type="button" onclick="moveProjectRank(${idx}, 1)" ${idx === state.projects.length - 1 ? 'disabled' : ''} title="Move Down" class="p-1 rounded-md bg-slate-800 text-slate-300 hover:text-sky-300 disabled:opacity-30 disabled:pointer-events-none"><i data-lucide="arrow-down" class="w-3.5 h-3.5"></i></button>
                    </div>
                    <h5 class="font-bold text-sky-300 text-sm truncate">${escapeHtml(p.title)}</h5>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 text-xs">
                    <button onclick="toggleProj('${p.id}', 'showProject')" class="px-2.5 py-1 rounded-lg ${p.showProject ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'}">${p.showProject ? 'Visible' : 'Hidden'}</button>
                    <button onclick="toggleProj('${p.id}', 'showLive')" class="px-2.5 py-1 rounded-lg ${p.showLive ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-800 text-slate-400'}">Live: ${p.showLive ? 'ON' : 'OFF'}</button>
                    <button onclick="toggleProj('${p.id}', 'showGit')" class="px-2.5 py-1 rounded-lg ${p.showGit ? 'bg-indigo-500/20 text-blue-300' : 'bg-slate-800 text-slate-400'}">Git: ${p.showGit ? 'ON' : 'OFF'}</button>
                    <button onclick="updateProject('${p.id}')" class="px-3 py-1 rounded-lg bg-sky-400 text-slate-950 font-bold hover:bg-sky-300 transition">Save</button>
                    <button onclick="deleteProject('${p.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white transition">Delete</button>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Project Title</label>
                    <input id="pr-title-${p.id}" value="${escapeHtml(p.title)}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Tech Stack (comma-separated)</label>
                    <input id="pr-stack-${p.id}" value="${escapeHtml((Array.isArray(p.stack) ? p.stack : []).join(', '))}" placeholder="e.g. React, Node.js, PostgreSQL" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Live Demo URL</label>
                    <input id="pr-live-${p.id}" value="${escapeHtml(p.liveUrl || '')}" placeholder="https://..." class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">GitHub Repo URL</label>
                    <input id="pr-git-${p.id}" value="${escapeHtml(p.gitUrl || '')}" placeholder="https://github.com/..." class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                  </div>
                </div>
                <div class="min-w-0">
                  <label class="block text-[10px] text-slate-400 mb-1">Description</label>
                  <textarea id="pr-desc-${p.id}" rows="2" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:border-sky-400">${escapeHtml(p.description)}</textarea>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (activeAdminTab === 'certifications') {
        const certs = state.certifications || [];
        container.innerHTML = `
          <div class="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 class="font-bold text-white text-sm">Add Certification, Badge, or Achievement</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Title</label>
                <input id="new-cert-title" placeholder="e.g. Introduction to SQL" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Issuer / Organization</label>
                <input id="new-cert-issuer" placeholder="e.g. DataCamp / Coursera / Cisco" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Type</label>
                <select id="new-cert-type" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400">
                  <option value="Certification">Certification</option>
                  <option value="Badge">Badge</option>
                  <option value="Achievement">Achievement</option>
                </select>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Category / Topic</label>
                <input id="new-cert-cat" placeholder="e.g. AI / Automation, Database, Cloud" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Issue Date</label>
                <input id="new-cert-date" placeholder="e.g. Nov 12, 2026" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Certificate / Credential ID</label>
                <input id="new-cert-id" placeholder="e.g. C48134" class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">View Credential URL (LinkedIn / Verify Link)</label>
                <input id="new-cert-cred-url" placeholder="https://coursera.org/verify/..." class="w-full min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
              </div>
              <div class="min-w-0">
                <label class="block text-[10px] text-slate-400 mb-1">Upload Certificate Image or PDF (max ~3MB)</label>
                <div class="flex gap-2">
                  <input id="new-cert-file-url" placeholder="Or paste image/PDF URL..." class="flex-1 min-w-0 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"/>
                  <label class="px-3 py-2 rounded-lg bg-slate-800 text-xs text-sky-300 cursor-pointer hover:bg-slate-700 shrink-0">Upload<input type="file" accept="image/*,application/pdf" class="hidden" onchange="handleCertFileUpload(event, null)"/></label>
                </div>
                <p id="new-cert-file-status" class="text-[10px] text-emerald-400 mt-1 hidden"></p>
              </div>
            </div>
            <button onclick="addCertification()" class="px-5 py-2 rounded-xl bg-sky-400 text-slate-950 font-bold text-xs hover:bg-sky-300 transition">Add Certification</button>
          </div>

          <div class="space-y-3">
            <div class="flex items-center justify-between px-1">
              <p class="text-xs font-semibold text-sky-400">Manage Certifications & Badges (${certs.length})</p>
            </div>
            ${certs.map((c, idx) => `
              <div class="p-4 rounded-2xl bg-[#04091a]/85 border border-slate-800 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/80">
                  <div class="flex items-center gap-2 min-w-0">
                    <button type="button" onclick="moveCertRank(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="p-1 rounded-md bg-slate-800 text-slate-300 hover:text-sky-300 disabled:opacity-30 disabled:pointer-events-none"><i data-lucide="arrow-up" class="w-3.5 h-3.5"></i></button>
                    <button type="button" onclick="moveCertRank(${idx}, 1)" ${idx === certs.length - 1 ? 'disabled' : ''} class="p-1 rounded-md bg-slate-800 text-slate-300 hover:text-sky-300 disabled:opacity-30 disabled:pointer-events-none"><i data-lucide="arrow-down" class="w-3.5 h-3.5"></i></button>
                    <h5 class="font-bold text-sky-300 text-sm truncate">#${idx + 1} · ${escapeHtml(c.title)}</h5>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 text-xs">
                    <button onclick="toggleCertVisible('${c.id}')" class="px-2.5 py-1 rounded-lg ${c.showCert !== false ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'}">${c.showCert !== false ? 'Visible' : 'Hidden'}</button>
                    <button onclick="updateCertification('${c.id}')" class="px-3 py-1 rounded-lg bg-sky-400 text-slate-950 font-bold hover:bg-sky-300 transition">Save</button>
                    <button onclick="deleteCertification('${c.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white transition">Delete</button>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Title</label>
                    <input id="ct-title-${c.id}" value="${escapeHtml(c.title)}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Issuer</label>
                    <input id="ct-issuer-${c.id}" value="${escapeHtml(c.issuer || '')}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Type</label>
                    <select id="ct-type-${c.id}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white">
                      <option value="Certification" ${(c.type || 'Certification') === 'Certification' ? 'selected' : ''}>Certification</option>
                      <option value="Badge" ${c.type === 'Badge' ? 'selected' : ''}>Badge</option>
                      <option value="Achievement" ${c.type === 'Achievement' ? 'selected' : ''}>Achievement</option>
                    </select>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Category / Topic</label>
                    <input id="ct-cat-${c.id}" value="${escapeHtml(c.category || '')}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Issue Date</label>
                    <input id="ct-date-${c.id}" value="${escapeHtml(c.issueDate || '')}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Certificate ID</label>
                    <input id="ct-id-${c.id}" value="${escapeHtml(c.certId || '')}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">View Credential URL</label>
                    <input id="ct-cred-${c.id}" value="${escapeHtml(c.credentialUrl || '')}" class="w-full min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                  </div>
                  <div class="min-w-0">
                    <label class="block text-[10px] text-slate-400 mb-1">Image / PDF</label>
                    <div class="flex gap-2">
                      <input id="ct-file-${c.id}" value="${escapeHtml(c.fileUrl && c.fileUrl.startsWith('data:') ? (isPdfMedia(c) ? '[Uploaded PDF]' : '[Uploaded Image]') : (c.fileUrl || ''))}" class="flex-1 min-w-0 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                      <label class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs text-sky-300 cursor-pointer hover:bg-slate-700 shrink-0">Upload<input type="file" accept="image/*,application/pdf" class="hidden" onchange="handleCertFileUpload(event, '${c.id}')"/></label>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (activeAdminTab === 'contacts') {
        container.innerHTML = `
          <div class="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 class="font-bold text-white text-sm">Add Social / Contact Link</h4>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input id="new-ct-plat" placeholder="Platform (e.g. Instagram)" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
              <input id="new-ct-lbl" placeholder="Display Text (@handle / phone)" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
              <input id="new-ct-url" placeholder="URL / mailto: / tel:" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
              <select id="new-ct-icon" class="px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white">
                <option value="instagram">Instagram</option>
                <option value="facebook">Facebook</option>
                <option value="linkedin">LinkedIn</option>
                <option value="github">GitHub</option>
                <option value="mail">Gmail / Email</option>
                <option value="phone">Phone</option>
                <option value="globe">Website / Other</option>
              </select>
            </div>
            <button onclick="addContact()" class="px-5 py-2 rounded-xl bg-sky-400 text-slate-950 font-bold text-xs">Add Contact</button>
          </div>
          <div class="space-y-2">
            ${state.contacts.map(c => `
              <div class="p-3 rounded-xl bg-[#04091a]/85 border border-slate-800 flex items-center justify-between">
                <span class="text-xs text-white"><strong>${escapeHtml(c.platform)}:</strong> ${escapeHtml(c.label)}</span>
                <button onclick="deleteContact('${c.id}')" class="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs">Delete</button>
              </div>
            `).join('')}
          </div>
          <div class="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 space-y-2">
            <h4 class="font-bold text-white text-sm">Received Quotes (${state.quotes.length})</h4>
            ${state.quotes.length === 0 ? '<p class="text-xs text-slate-500">No quotes submitted yet.</p>' : state.quotes.map(q => `
              <div class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
                <div class="flex justify-between text-sky-400 font-semibold"><span>${escapeHtml(q.name)} (${escapeHtml(q.email)})</span><span>${escapeHtml(q.budget || 'N/A')}</span></div>
                <p class="text-white font-medium">${escapeHtml(q.subject)}</p>
                <p class="text-slate-400">${escapeHtml(q.message)}</p>
              </div>
            `).join('')}
          </div>
        `;
      } else if (activeAdminTab === 'security') {
        container.innerHTML = `
          <div class="max-w-xl mx-auto bg-slate-900/60 p-6 rounded-2xl border border-sky-500/25 space-y-4">
            <div class="flex items-center gap-3">
              <span class="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center"><i data-lucide="key-round" class="w-5 h-5"></i></span>
              <div>
                <h4 class="font-bold text-white text-sm">Change Owner Passcode (with Gmail Verification)</h4>
                <p class="text-xs text-slate-400">Verify your owner Gmail with a 6-digit OTP before updating your passcode.</p>
              </div>
            </div>
            <div>
              <label class="text-xs text-slate-400">Owner Verification Gmail</label>
              <div class="flex gap-2 mt-1">
                <input id="sec-gmail" type="email" value="${escapeHtml(state.ownerEmail)}" class="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
                <button onclick="sendGmailOtp()" class="px-4 py-2 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition">Send Gmail OTP</button>
              </div>
              <p id="sec-otp-hint" class="hidden text-[11px] text-sky-300 mt-1.5 font-mono-code"></p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="text-xs text-slate-400">6-Digit Gmail OTP</label>
                <input id="sec-otp-input" placeholder="e.g. 482910" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white font-mono-code"/>
              </div>
              <div>
                <label class="text-xs text-slate-400">Current Passcode</label>
                <input id="sec-curr-pass" type="password" placeholder="Current passcode" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="text-xs text-slate-400">New Passcode</label>
                <input id="sec-new-pass" type="password" placeholder="Min 6 characters" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
              </div>
              <div>
                <label class="text-xs text-slate-400">Confirm New Passcode</label>
                <input id="sec-conf-pass" type="password" placeholder="Repeat new passcode" class="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"/>
              </div>
            </div>
            <p id="sec-error" class="hidden text-xs text-rose-400"></p>
            <button onclick="changeOwnerPasscode()" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-400 via-blue-500 to-blue-600 text-slate-950 font-bold text-xs hover:opacity-95 transition">Verify Gmail & Update Passcode</button>
          </div>
        `;
      }
      refreshIcons();
    }

    // Admin Action Helpers
    window.sendGmailOtp = async () => {
      const hint = document.getElementById('sec-otp-hint');
      try {
        const res = await fetch('/api/admin/otp/request', { method: 'POST' });
        const data = await res.json();
        hint.textContent = data.message || 'Verification code requested.';
        hint.classList.remove('hidden');
        showToast(data.emailed ? 'OTP sent to your Gmail!' : 'OTP logged in server console (configure SMTP).');
      } catch (e) {
        showToast('Failed to request OTP.');
      }
    };

    window.changeOwnerPasscode = async () => {
      const otpIn = document.getElementById('sec-otp-input').value.trim();
      const next = document.getElementById('sec-new-pass').value;
      const conf = document.getElementById('sec-conf-pass').value;
      const err = document.getElementById('sec-error');

      if (!otpIn) {
        err.textContent = 'Enter the 6-digit Gmail OTP first.';
        err.classList.remove('hidden'); return;
      }
      if (next.length < 6 || next !== conf) {
        err.textContent = 'New passcodes must match and be at least 6 characters.';
        err.classList.remove('hidden'); return;
      }
      err.classList.add('hidden');
      try {
        const res = await fetch('/api/admin/otp/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ otp: otpIn, newPasscode: next })
        });
        const data = await res.json();
        if (!res.ok) {
          err.textContent = data.error || 'OTP verification failed.';
          err.classList.remove('hidden'); return;
        }
        showToast('Passcode updated & verified!');
        renderAdminContent();
      } catch (e) {
        err.textContent = 'Network error updating passcode.';
        err.classList.remove('hidden');
      }
    };

    window.deleteAboutImage = () => {
      state.about.heroImage = '';
      saveState(); renderAll(); renderAdminContent(); showToast('About Me image deleted!');
    };

    window.handleCvUpload = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        showToast('Please select a PDF file for your CV.');
        return;
      }
      if (file.size > 3.2 * 1024 * 1024) {
        showToast('CV PDF too large (max ~3MB).');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.home.cvUrl = reader.result;
        state.home.cvFileName = file.name || 'Sani_Alam_CV.pdf';
        saveState(); renderAll(); renderAdminContent(); showToast('CV uploaded & published!');
      };
      reader.readAsDataURL(file);
    };

    window.deleteCv = () => {
      state.home.cvUrl = '';
      state.home.cvFileName = '';
      saveState(); renderAll(); renderAdminContent(); showToast('CV deleted!');
    };

    window.handleImgUpload = (e, target) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (target === 'homePortrait') state.home.portraitImage = reader.result;
        if (target === 'aboutHero') state.about.heroImage = reader.result;
        saveState(); renderAll(); renderAdminContent(); showToast('Image updated!');
      };
      reader.readAsDataURL(file);
    };

    window.saveProfileBasic = () => {
      state.home.name = document.getElementById('adm-name').value.trim() || state.home.name;
      state.home.badge = document.getElementById('adm-badge').value.trim();
      state.home.summary = document.getElementById('adm-summary').value.trim();
      const aUrl = document.getElementById('adm-about-url').value.trim();
      if (aUrl !== '[Uploaded Image]') state.about.heroImage = aUrl;
      state.about.bio = document.getElementById('adm-bio').value.trim();
      state.about.hobbies = document.getElementById('adm-hobbies').value.split(',').map(s => s.trim()).filter(Boolean);
      saveState(); renderAll(); showToast('Profile & About Me saved!');
    };

    window.addInterest = () => {
      const name = document.getElementById('new-int-name').value.trim();
      const icon = document.getElementById('new-int-icon').value;
      if (!name) return;
      state.about.interests.push({ id: 'int_' + Date.now(), name, icon });
      saveState(); renderAll(); renderAdminContent(); showToast('Interest added!');
    };

    window.deleteInterest = (id) => {
      state.about.interests = state.about.interests.filter(i => i.id !== id);
      saveState(); renderAll(); renderAdminContent();
    };

    window.addEducation = () => {
      const degree = document.getElementById('new-edu-deg').value.trim();
      const institution = document.getElementById('new-edu-inst').value.trim();
      const groupDept = (document.getElementById('new-edu-dept')?.value || '').trim();
      const gpa = (document.getElementById('new-edu-gpa')?.value || '').trim();
      const period = document.getElementById('new-edu-per').value.trim();
      if (!degree || !institution) return;
      state.about.educations.push({ id: 'edu_' + Date.now(), degree, institution, groupDept, gpa, period });
      saveState(); renderAll(); renderAdminContent(); showToast('Education added!');
    };

    window.updateEducation = (id) => {
      const ed = state.about.educations.find(e => e.id === id);
      if (!ed) return;
      ed.degree = document.getElementById(`ed-deg-${id}`).value.trim() || ed.degree;
      ed.institution = document.getElementById(`ed-inst-${id}`).value.trim() || ed.institution;
      ed.groupDept = document.getElementById(`ed-dept-${id}`).value.trim();
      ed.gpa = document.getElementById(`ed-gpa-${id}`).value.trim();
      ed.period = document.getElementById(`ed-per-${id}`).value.trim();
      delete ed.focus;
      saveState(); renderAll(); renderAdminContent(); showToast('Education updated!');
    };

    window.deleteEducation = (id) => {
      state.about.educations = state.about.educations.filter(e => e.id !== id);
      saveState(); renderAll(); renderAdminContent(); showToast('Education deleted!');
    };

    window.addSkill = () => {
      const techKey = document.getElementById('new-sk-tech').value;
      const tech = TECH_ICON_MAP[techKey] || TECH_ICON_MAP['php'];
      const name = document.getElementById('new-sk-name').value.trim() || tech.label;
      const category = document.getElementById('new-sk-cat').value || tech.category;
      const anim = tech.anim || 'float';
      state.skills.push({ id: 'sk_' + Date.now(), name, category, techKey, anim });
      saveState(); renderAll(); renderAdminContent(); showToast('Skill added with dedicated icon & animation!');
    };

    window.deleteSkill = (id) => {
      state.skills = state.skills.filter(s => s.id !== id);
      saveState(); renderAll(); renderAdminContent();
    };

    window.addProject = () => {
      const title = document.getElementById('new-pr-title').value.trim();
      if (!title) return;
      const stack = document.getElementById('new-pr-stack').value.split(',').map(s => s.trim()).filter(Boolean);
      const liveUrl = document.getElementById('new-pr-live').value.trim();
      const gitUrl = document.getElementById('new-pr-git').value.trim();
      const description = document.getElementById('new-pr-desc').value.trim();
      state.projects.unshift({
        id: 'pr_' + Date.now(), title, description, stack, liveUrl, gitUrl,
        showProject: true, showLive: Boolean(liveUrl), showGit: Boolean(gitUrl)
      });
      saveState(); renderAll(); renderAdminContent(); showToast('Project added!');
    };

    window.toggleProj = (id, key) => {
      const p = state.projects.find(x => x.id === id);
      if (p) { p[key] = !p[key]; saveState(); renderAll(); renderAdminContent(); }
    };

    window.updateProject = (id) => {
      const p = state.projects.find(x => x.id === id);
      if (!p) return;
      const oldLive = (p.liveUrl || '').trim();
      const oldGit = (p.gitUrl || '').trim();
      p.title = document.getElementById(`pr-title-${id}`).value.trim() || p.title;
      p.stack = document.getElementById(`pr-stack-${id}`).value.split(',').map(s => s.trim()).filter(Boolean);
      p.liveUrl = document.getElementById(`pr-live-${id}`).value.trim();
      p.gitUrl = document.getElementById(`pr-git-${id}`).value.trim();
      p.description = document.getElementById(`pr-desc-${id}`).value.trim();
      if (!oldLive && p.liveUrl) p.showLive = true;
      if (!oldGit && p.gitUrl) p.showGit = true;
      saveState(); renderAll(); renderAdminContent(); showToast('Project updated!');
    };

    window.updateProjDesc = (id, val) => {
      const p = state.projects.find(x => x.id === id);
      if (p) { p.description = val; saveState(); renderAll(); showToast('Description updated!'); }
    };

    window.deleteProject = (id) => {
      state.projects = state.projects.filter(p => p.id !== id);
      saveState(); renderAll(); renderAdminContent();
    };

    let dragProjIndex = null;
    window.enableProjDrag = (handleEl) => {
      const card = handleEl.closest('.admin-proj-item');
      if (!card) return;
      card.draggable = true;
      card.ondragstart = (e) => {
        dragProjIndex = Number(card.dataset.projAdminIdx);
        card.classList.add('opacity-50');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', String(dragProjIndex));
        }
      };
    };
    window.disableProjDrag = (handleEl) => {
      const card = handleEl.closest('.admin-proj-item');
      if (card) card.draggable = false;
    };
    window.handleProjDragOver = (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    };
    window.handleProjDragEnter = (e) => {
      const card = e.currentTarget;
      if (Number(card.dataset.projAdminIdx) !== dragProjIndex) {
        card.classList.add('border-sky-400', 'ring-1', 'ring-sky-400/50');
      }
    };
    window.handleProjDragLeave = (e) => {
      e.currentTarget.classList.remove('border-sky-400', 'ring-1', 'ring-sky-400/50');
    };
    window.handleProjDrop = (e, dropIdx) => {
      e.preventDefault();
      e.currentTarget.classList.remove('border-sky-400', 'ring-1', 'ring-sky-400/50');
      if (dragProjIndex === null || dragProjIndex === dropIdx) return;
      const [moved] = state.projects.splice(dragProjIndex, 1);
      state.projects.splice(dropIdx, 0, moved);
      dragProjIndex = null;
      saveState(); renderAll(); renderAdminContent(); showToast('Project rank updated!');
    };
    window.handleProjDragEnd = (e) => {
      e.currentTarget.draggable = false;
      e.currentTarget.classList.remove('opacity-50');
      document.querySelectorAll('.admin-proj-item').forEach(el => {
        el.classList.remove('border-sky-400', 'ring-1', 'ring-sky-400/50');
      });
      dragProjIndex = null;
    };
    window.moveProjectRank = (idx, dir) => {
      const target = idx + dir;
      if (target < 0 || target >= state.projects.length) return;
      const [moved] = state.projects.splice(idx, 1);
      state.projects.splice(target, 0, moved);
      saveState(); renderAll(); renderAdminContent(); showToast('Project rank updated!');
    };

    async function compressCertFileToImage(file) {
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      if (isPdf && window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const pdf = await window.pdfjsLib.getDocument(dataUrl).promise;
        const page = await pdf.getPage(1);
        const unscaled = page.getViewport({ scale: 1 });
        const scale = Math.min(2.2, 1280 / unscaled.width);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        return { dataUrl: canvas.toDataURL('image/jpeg', 0.86), mediaType: 'image' };
      }

      if (!isPdf) {
        const img = await new Promise((resolve, reject) => {
          const im = new Image();
          im.onload = () => resolve(im);
          im.onerror = reject;
          im.src = dataUrl;
        });
        const maxDim = 1280;
        const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        return { dataUrl: canvas.toDataURL('image/jpeg', 0.86), mediaType: 'image' };
      }

      return { dataUrl, mediaType: 'pdf' };
    }

    window.handleCertFileUpload = async (e, certId) => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 10 * 1024 * 1024) {
        showToast('File too large (max 10MB).');
        return;
      }
      try {
        showToast('Optimizing certificate...');
        const result = await compressCertFileToImage(file);
        if (!certId) {
          pendingCertFile = result;
          const st = document.getElementById('new-cert-file-status');
          if (st) {
            st.textContent = `Ready: ${file.name} (optimized)`;
            st.classList.remove('hidden');
          }
          const urlIn = document.getElementById('new-cert-file-url');
          if (urlIn) urlIn.value = '[Uploaded Image]';
          showToast('Certificate ready — click Add Certification.');
        } else {
          const c = (state.certifications || []).find(x => x.id === certId);
          if (c) {
            c.fileUrl = result.dataUrl;
            c.mediaType = result.mediaType;
            const ok = await saveState();
            renderAll(); renderAdminContent();
            if (ok) showToast('Certificate updated & saved!');
          }
        }
      } catch (err) {
        console.error(err);
        showToast('Could not process certificate file.');
      }
    };

    window.addCertification = () => {
      const title = document.getElementById('new-cert-title').value.trim();
      if (!title) { showToast('Please enter a title.'); return; }
      const issuer = document.getElementById('new-cert-issuer').value.trim();
      const type = document.getElementById('new-cert-type').value;
      const category = document.getElementById('new-cert-cat').value.trim() || type;
      const issueDate = document.getElementById('new-cert-date').value.trim();
      const certId = document.getElementById('new-cert-id').value.trim();
      const credentialUrl = document.getElementById('new-cert-cred-url').value.trim();
      const rawFileUrl = document.getElementById('new-cert-file-url').value.trim();

      let fileUrl = '';
      let mediaType = 'image';
      if (pendingCertFile.dataUrl && (rawFileUrl === '[Uploaded PDF]' || rawFileUrl === '[Uploaded Image]' || !rawFileUrl)) {
        fileUrl = pendingCertFile.dataUrl;
        mediaType = pendingCertFile.mediaType;
      } else if (rawFileUrl && rawFileUrl !== '[Uploaded PDF]' && rawFileUrl !== '[Uploaded Image]') {
        fileUrl = rawFileUrl;
        mediaType = rawFileUrl.toLowerCase().endsWith('.pdf') ? 'pdf' : 'image';
      }

      if (!Array.isArray(state.certifications)) state.certifications = [];
      state.certifications.unshift({
        id: 'cert_' + Date.now(),
        title, issuer, type, category, issueDate, certId, credentialUrl, fileUrl, mediaType,
        showCert: true
      });
      pendingCertFile = { dataUrl: '', mediaType: '' };
      saveState(); renderAll(); renderAdminContent(); showToast('Certification added!');
    };

    window.updateCertification = (id) => {
      const c = (state.certifications || []).find(x => x.id === id);
      if (!c) return;
      c.title = document.getElementById(`ct-title-${id}`).value.trim() || c.title;
      c.issuer = document.getElementById(`ct-issuer-${id}`).value.trim();
      c.type = document.getElementById(`ct-type-${id}`).value;
      c.category = document.getElementById(`ct-cat-${id}`).value.trim() || c.type;
      c.issueDate = document.getElementById(`ct-date-${id}`).value.trim();
      c.certId = document.getElementById(`ct-id-${id}`).value.trim();
      c.credentialUrl = document.getElementById(`ct-cred-${id}`).value.trim();
      const fVal = document.getElementById(`ct-file-${id}`).value.trim();
      if (fVal !== '[Uploaded PDF]' && fVal !== '[Uploaded Image]') {
        c.fileUrl = fVal;
        c.mediaType = fVal.toLowerCase().endsWith('.pdf') ? 'pdf' : 'image';
      }
      saveState(); renderAll(); renderAdminContent(); showToast('Certification updated!');
    };

    window.toggleCertVisible = (id) => {
      const c = (state.certifications || []).find(x => x.id === id);
      if (c) { c.showCert = c.showCert === false ? true : false; saveState(); renderAll(); renderAdminContent(); }
    };

    window.deleteCertification = (id) => {
      state.certifications = (state.certifications || []).filter(c => c.id !== id);
      saveState(); renderAll(); renderAdminContent(); showToast('Certification deleted!');
    };

    window.moveCertRank = (idx, dir) => {
      const certs = state.certifications || [];
      const target = idx + dir;
      if (target < 0 || target >= certs.length) return;
      const [moved] = certs.splice(idx, 1);
      certs.splice(target, 0, moved);
      saveState(); renderAll(); renderAdminContent(); showToast('Certification order updated!');
    };

    window.addContact = () => {
      const platform = document.getElementById('new-ct-plat').value.trim();
      const label = document.getElementById('new-ct-lbl').value.trim();
      const url = document.getElementById('new-ct-url').value.trim();
      const icon = document.getElementById('new-ct-icon').value;
      if (!platform || !label) return;
      state.contacts.push({ id: 'ct_' + Date.now(), platform, label, url: url || '#', icon });
      saveState(); renderAll(); renderAdminContent(); showToast('Contact link added!');
    };

    window.deleteContact = (id) => {
      state.contacts = state.contacts.filter(c => c.id !== id);
      saveState(); renderAll(); renderAdminContent();
    };

    // =========================================================
    // 6. UTILITIES, EVENTS & SCROLL OBSERVER
    // =========================================================
    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
    }

    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      setTimeout(() => t.classList.add('hidden'), 2800);
    }

    let revealObserver = null;
    let navClickLockUntil = 0;

    function setActiveNav(sectionId) {
      document.querySelectorAll('#desktop-nav .nav-link').forEach(link => {
        const isTarget = link.dataset.section === sectionId;
        if (link.classList.contains('nav-contact')) {
          link.className = isTarget
            ? 'nav-link nav-contact px-4 py-1.5 rounded-full bg-sky-400 text-slate-950 border border-sky-300 font-bold shadow-md shadow-sky-500/30 transition-all duration-200'
            : 'nav-link nav-contact px-4 py-1.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/35 hover:bg-sky-400 hover:text-slate-950 font-semibold transition-all duration-200';
        } else {
          link.className = isTarget
            ? 'nav-link text-sky-400 font-semibold transition-colors duration-200'
            : 'nav-link text-slate-300 hover:text-sky-400 transition-colors duration-200';
        }
      });
    }

    function syncActiveNavFromScroll() {
      if (Date.now() < navClickLockUntil) return;
      const sections = Array.from(document.querySelectorAll('main > section'));
      const midY = window.scrollY + window.innerHeight * 0.4;
      let currentId = 'home';
      for (const sec of sections) {
        if (sec.offsetTop <= midY) currentId = sec.id;
      }
      setActiveNav(currentId);
    }

    function revealSection(secEl) {
      if (!secEl) return;
      secEl.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }

    function observeReveals() {
      const sections = document.querySelectorAll('main > section');
      const els = document.querySelectorAll('.reveal');
      if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('visible'));
        return;
      }
      if (revealObserver) revealObserver.disconnect();
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            revealSection(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px' });
      sections.forEach(sec => revealObserver.observe(sec));

      document.querySelectorAll('#desktop-nav .nav-link').forEach(link => {
        if (link.dataset.navBound) return;
        link.dataset.navBound = '1';
        link.addEventListener('click', () => {
          if (link.dataset.section) {
            navClickLockUntil = Date.now() + 800;
            setActiveNav(link.dataset.section);
          }
        });
      });

      if (!window.__navScrollBound) {
        window.__navScrollBound = true;
        let navTick = false;
        window.addEventListener('scroll', () => {
          if (!navTick) {
            navTick = true;
            requestAnimationFrame(() => {
              syncActiveNavFromScroll();
              navTick = false;
            });
          }
        }, { passive: true });
      }
      syncActiveNavFromScroll();
    }

    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('mobile-nav').classList.toggle('hidden');
    });
    document.querySelectorAll('#mobile-nav a').forEach(a => {
      a.addEventListener('click', () => document.getElementById('mobile-nav').classList.add('hidden'));
    });

    // Project Coverflow Slideshow Controls & Touch Swipe
    document.getElementById('proj-prev-btn')?.addEventListener('click', () => {
      const total = state.projects.filter(p => p.showProject).length;
      if (total < 2) return;
      activeProjectIndex = (activeProjectIndex - 1 + total) % total;
      updateProjectCoverflow();
    });
    document.getElementById('proj-next-btn')?.addEventListener('click', () => {
      const total = state.projects.filter(p => p.showProject).length;
      if (total < 2) return;
      activeProjectIndex = (activeProjectIndex + 1) % total;
      updateProjectCoverflow();
    });
    let projTouchStartX = 0;
    document.getElementById('projects-grid')?.addEventListener('touchstart', (e) => {
      projTouchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    document.getElementById('projects-grid')?.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - projTouchStartX;
      const total = state.projects.filter(p => p.showProject).length;
      if (total < 2 || Math.abs(dx) < 40) return;
      activeProjectIndex = dx < 0
        ? (activeProjectIndex + 1) % total
        : (activeProjectIndex - 1 + total) % total;
      updateProjectCoverflow();
    }, { passive: true });

    let lastCertPerPage = getCertsPerPage();
    window.addEventListener('resize', () => {
      const next = getCertsPerPage();
      if (next !== lastCertPerPage) {
        lastCertPerPage = next;
        renderCertifications(true);
        refreshIcons();
      }
    });

    document.querySelectorAll('.cert-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCertFilter = btn.dataset.certCat;
        currentCertPage = 0;
        document.querySelectorAll('.cert-tab').forEach(b => {
          b.className = b.dataset.certCat === activeCertFilter
            ? 'cert-tab px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-400 text-slate-950 transition'
            : 'cert-tab px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#04091a]/85 border border-slate-700/80 text-slate-300 hover:border-sky-400/50 transition';
        });
        renderCertifications(true);
        refreshIcons();
      });
    });

    document.getElementById('cert-prev-btn')?.addEventListener('click', () => {
      if (currentCertPage > 0) {
        currentCertPage--;
        renderCertifications(true);
        refreshIcons();
      }
    });
    document.getElementById('cert-next-btn')?.addEventListener('click', () => {
      const list = (state.certifications || []).filter(c => c.showCert !== false);
      const filtered = activeCertFilter === 'All' ? list : list.filter(c => (c.type || 'Certification') === activeCertFilter);
      const totalPages = Math.max(1, Math.ceil(filtered.length / getCertsPerPage()));
      if (currentCertPage < totalPages - 1) {
        currentCertPage++;
        renderCertifications(true);
        refreshIcons();
      }
    });

    document.getElementById('close-cert-modal-btn')?.addEventListener('click', closeCertLightbox);
    document.getElementById('cert-lightbox-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'cert-lightbox-modal') closeCertLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCertLightbox();
    });

    document.querySelectorAll('.skill-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSkillFilter = btn.dataset.cat;
        document.querySelectorAll('.skill-tab').forEach(b => {
          b.className = b.dataset.cat === activeSkillFilter
            ? 'skill-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-400 text-slate-950 transition'
            : 'skill-tab px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#04091a]/85 border border-slate-700/80 text-slate-300 hover:border-sky-400/50 transition';
        });
        renderSkills();
        refreshIcons();
        observeReveals();
      });
    });

    document.getElementById('quote-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById('q-name').value.trim(),
        email: document.getElementById('q-email').value.trim(),
        message: document.getElementById('q-message').value.trim(),
      };
      const st = document.getElementById('quote-status');
      try {
        const res = await fetch('/api/quotes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed');
        state.quotes.unshift(data.quote);
        e.target.reset();
        st.textContent = data.emailed
          ? 'Quote sent straight to Sani Alam\'s Gmail!'
          : 'Quote saved! (Configure Gmail SMTP in .env for email delivery.)';
        st.classList.remove('hidden');
        showToast('Quote sent!');
      } catch (err) {
        st.textContent = 'Could not send quote. Please try again.';
        st.classList.remove('hidden');
      }
    });

    function openPasscodeModal() {
      document.getElementById('passcode-modal').classList.remove('hidden');
      document.getElementById('passcode-input').focus();
    }
    document.getElementById('owner-access-trigger').addEventListener('click', openPasscodeModal);
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') openPasscodeModal();
    });
    document.getElementById('close-passcode-btn').addEventListener('click', () => {
      document.getElementById('passcode-modal').classList.add('hidden');
    });
    document.getElementById('passcode-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = document.getElementById('passcode-input').value;
      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode: val })
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          state.quotes = data.quotes || [];
          document.getElementById('passcode-modal').classList.add('hidden');
          document.getElementById('passcode-error').classList.add('hidden');
          document.getElementById('passcode-input').value = '';
          window.__adminOpen = true;
          document.getElementById('admin-panel').classList.remove('hidden');
          renderAdminContent();
          refreshIcons();
        } else {
          document.getElementById('passcode-error').classList.remove('hidden');
        }
      } catch (err) {
        document.getElementById('passcode-error').classList.remove('hidden');
      }
    });
    document.getElementById('close-admin-btn').addEventListener('click', () => {
      document.getElementById('admin-panel').classList.add('hidden');
      window.__adminOpen = false;
      if (window.__resumeConstellation) window.__resumeConstellation();
      if (window.__resume4D) window.__resume4D();
    });
    document.getElementById('admin-reset-btn').addEventListener('click', async () => {
      try {
        const res = await fetch('/api/admin/reset', { method: 'POST' });
        const data = await res.json();
        if (res.ok && data.state) {
          const quotes = state.quotes || [];
          state = data.state;
          state.quotes = quotes;
          renderAll(); renderAdminContent(); showToast('Reset to defaults!');
        }
      } catch (err) {
        showToast('Failed to reset defaults.');
      }
    });
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeAdminTab = btn.dataset.adminTab;
        document.querySelectorAll('.admin-tab-btn').forEach(b => {
          b.className = b.dataset.adminTab === activeAdminTab
            ? 'admin-tab-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-400 text-slate-950'
            : 'admin-tab-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300';
        });
        renderAdminContent();
        refreshIcons();
      });
    });

    function initHome4DTesseract() {
      const canvas = document.getElementById('home-4d-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      let width = 0, height = 0, dpr = 1;

      function resize() {
        const rect = canvas.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(rect.width, 280);
        height = Math.max(rect.height, 280);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener('resize', resize);

      // 4D Tesseract (16 vertices, 32 edges)
      const verts4D = [];
      for (let i = 0; i < 16; i++) {
        verts4D.push([
          (i & 1) ? 1 : -1,
          (i & 2) ? 1 : -1,
          (i & 4) ? 1 : -1,
          (i & 8) ? 1 : -1
        ]);
      }
      const edges = [];
      for (let i = 0; i < 16; i++) {
        for (let b = 0; b < 4; b++) {
          const j = i ^ (1 << b);
          if (i < j) edges.push([i, j]);
        }
      }

      // Nested 4D 16-Cell / Orthoplex core (8 vertices, 24 edges)
      const orthoVerts = [
        [1,0,0,0], [-1,0,0,0],
        [0,1,0,0], [0,-1,0,0],
        [0,0,1,0], [0,0,-1,0],
        [0,0,0,1], [0,0,0,-1]
      ];
      const orthoEdges = [];
      for (let i = 0; i < 8; i++) {
        for (let j = i + 1; j < 8; j++) {
          if (Math.floor(i / 2) !== Math.floor(j / 2)) orthoEdges.push([i, j]);
        }
      }

      let mx = 0, my = 0;
      const homeEl = document.getElementById('home');
      if (homeEl) {
        homeEl.addEventListener('mousemove', (e) => {
          const r = homeEl.getBoundingClientRect();
          mx = ((e.clientX - r.left) / r.width - 0.5) * 1.4;
          my = ((e.clientY - r.top) / r.height - 0.5) * 1.4;
        });
      }

      let t = 0;
      function rotate4D(v, axw, ayw, azw, axy, ayz) {
        let [x, y, z, w] = v;
        // XW plane
        let nx = x * Math.cos(axw) - w * Math.sin(axw);
        let nw = x * Math.sin(axw) + w * Math.cos(axw);
        x = nx; w = nw;
        // YW plane
        let ny = y * Math.cos(ayw) - w * Math.sin(ayw);
        nw = y * Math.sin(ayw) + w * Math.cos(ayw);
        y = ny; w = nw;
        // ZW plane
        let nz = z * Math.cos(azw) - w * Math.sin(azw);
        nw = z * Math.sin(azw) + w * Math.cos(azw);
        z = nz; w = nw;
        // XY plane
        nx = x * Math.cos(axy) - y * Math.sin(axy);
        ny = x * Math.sin(axy) + y * Math.cos(axy);
        x = nx; y = ny;
        // YZ plane
        ny = y * Math.cos(ayz) - z * Math.sin(ayz);
        nz = y * Math.sin(ayz) + z * Math.cos(ayz);
        y = ny; z = nz;
        return [x, y, z, w];
      }

      function project(v4, scale) {
        const wDist = 2.65;
        const wFactor = 1 / (wDist - v4[3]);
        const x3 = v4[0] * wFactor;
        const y3 = v4[1] * wFactor;
        const z3 = v4[2] * wFactor;

        const zDist = 3.2;
        const zFactor = 1 / (zDist - z3);
        return {
          x: width / 2 + x3 * zFactor * scale,
          y: height / 2 + y3 * zFactor * scale,
          depth: z3 + v4[3] * 0.55,
          w: v4[3]
        };
      }

      function frame() {
        t += 0.028;
        ctx.clearRect(0, 0, width, height);

        const cx = width / 2, cy = height / 2;
        const baseScale = Math.min(width, height) * 0.96;

        // Soft seamless ambient radial aura (blends into black-blue background)
        const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(width, height) * 0.46);
        aura.addColorStop(0, 'rgba(14, 165, 233, 0.16)');
        aura.addColorStop(0.5, 'rgba(37, 99, 235, 0.07)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(width, height) * 0.46, 0, Math.PI * 2);
        ctx.fill();

        const axw = t * 0.9 + mx * 0.6;
        const ayw = t * 0.65 + my * 0.6;
        const azw = t * 0.4;
        const axy = t * 0.35 + mx * 0.25;
        const ayz = 0.48 + Math.sin(t * 0.5) * 0.22 + my * 0.3;

        // Draw nested 4D 16-cell core
        const projOrtho = orthoVerts.map(v => project(rotate4D(v, -axw * 1.15, ayw * 0.9, azw, axy, ayz), baseScale * 0.52));
        ctx.save();
        ctx.lineCap = 'round';
        for (const [i, j] of orthoEdges) {
          const p1 = projOrtho[i], p2 = projOrtho[j];
          const avgD = (p1.depth + p2.depth) * 0.5;
          const alpha = Math.max(0.14, Math.min(0.55, 0.35 + avgD * 0.18));
          ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
        ctx.restore();

        // Draw main 4D Tesseract
        const projTesseract = verts4D.map(v => project(rotate4D(v, axw, ayw, azw, axy, ayz), baseScale));
        ctx.save();
        ctx.lineCap = 'round';
        for (const [i, j] of edges) {
          const p1 = projTesseract[i], p2 = projTesseract[j];
          const avgD = (p1.depth + p2.depth) * 0.5;
          const alpha = Math.max(0.22, Math.min(0.95, 0.55 + avgD * 0.32));
          const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
          grad.addColorStop(0, p1.w > 0 ? `rgba(56, 189, 248, ${alpha.toFixed(3)})` : `rgba(37, 99, 235, ${alpha.toFixed(3)})`);
          grad.addColorStop(1, p2.w > 0 ? `rgba(0, 210, 255, ${alpha.toFixed(3)})` : `rgba(59, 130, 246, ${alpha.toFixed(3)})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = Math.max(1.15, 1.9 + avgD * 0.85);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }

        // Glowing 4D vertices
        for (const p of projTesseract) {
          const r = Math.max(1.8, 2.7 + p.depth * 1.15);
          const alpha = Math.max(0.35, Math.min(1, 0.72 + p.depth * 0.25));
          ctx.fillStyle = p.w > 0 ? `rgba(186, 230, 253, ${alpha.toFixed(3)})` : `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (homeVisible && !window.__adminOpen) requestAnimationFrame(frame);
      }
      let homeVisible = true;
      window.__resume4D = () => { if (homeVisible && !window.__adminOpen) requestAnimationFrame(frame); };
      if ('IntersectionObserver' in window && homeEl) {
        new IntersectionObserver((entries) => {
          const vis = entries[0].isIntersecting;
          if (vis && !homeVisible) {
            homeVisible = true;
            requestAnimationFrame(frame);
          } else {
            homeVisible = vis;
          }
        }, { threshold: 0.01 }).observe(homeEl);
      }
      requestAnimationFrame(frame);
    }

    window.addEventListener('DOMContentLoaded', () => {
      initAmbientBackground();
      initHome4DTesseract();
      renderAll();
    });
