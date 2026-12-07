/**
 * Falcon Theory — Interactive Application Logic
 */

const ASSET_PREFIX = window.location.pathname.includes('/pages/') ? '..' : '.';

const SERVICES_DATA = [
  {
    num: '01',
    title: 'BRANDING',
    modalTitle: 'Boost Your Brand',
    tag: 'IDENTITY & POSITIONING',
    image: `${ASSET_PREFIX}/assets/team-design.jpg`,
    description:
      'Your brand is the first impression before a single word is spoken. We craft distinct identities, strategic positioning, and cohesive design systems that build instant authority and set you apart from the competition.',
    capabilities: [
      'Brand strategy',
      'Logo design',
      'Visual identity',
      'Brand guidelines',
      'Brand positioning',
    ],
    tags: ['Brand Strategy', 'Logo Design', 'Visual Identity', 'Guidelines'],
  },
  {
    num: '02',
    title: 'TRANSFORMATION',
    modalTitle: 'Transform Your Business',
    tag: 'WEB, GROWTH & PRODUCTION',
    image: `${ASSET_PREFIX}/assets/service-web-falcon.jpg`,
    description:
      'Modern growth demands more than just being online—it requires a unified digital ecosystem. From high-converting websites and e-commerce engines to SEO, targeted marketing, and cinema-grade visuals, we turn attention into measurable revenue.',
    capabilities: [
      'Website development',
      'Digital marketing',
      'SEO',
      'E-commerce solutions',
      'Photo & videography',
    ],
    tags: ['Web Dev', 'Digital Marketing', 'SEO', 'E-Commerce', 'Photo & Video'],
  },
  {
    num: '03',
    title: 'AUTOMATION',
    modalTitle: 'Automate & Scale',
    tag: 'AI & WORKFLOW SYSTEMS',
    image: `${ASSET_PREFIX}/assets/software.jpg`,
    description:
      'Scale faster without multiplying manual effort. We engineer intelligent workflows, AI-powered integrations, and automated CRM pipelines that streamline your business processes and keep growth running around the clock.',
    capabilities: [
      'Business process automation',
      'Workflow automation',
      'AI integration',
      'CRM automation',
      'Digital solutions',
    ],
    tags: ['Process Automation', 'AI Integration', 'CRM', 'Workflows'],
  },
];

const KEBANI_WORK = {
  id: 'kebani',
  num: '01',
  name: 'Kebani',
  year: '2025',
  category: 'WEB',
  client: 'Kebani Studio',
  industry: 'Architecture & Interior Design',
  liveUrl: 'https://kebani.co.in',
  image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80&auto=format&fit=crop',
  shortDesc: 'Luxury architecture and interior design studio crafting spaces that breathe.',
  tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
  results: [
    { label: 'Client Inquiries', value: '+140%' },
    { label: 'Avg Session Time', value: '3m 45s' },
    { label: 'Lighthouse Score', value: '98/100' },
  ],
  challenge:
    'Kebani needed an elevated, whisper-luxury digital platform that reflects the timeless architectural serenity and tactile beauty of their physical spaces, moving away from cluttered generic templates.',
  strategy:
    'We designed an editorial, boutique digital showroom emphasizing negative space, bespoke typography, smooth transitions, and high-resolution spatial storytelling.',
  solution:
    'A bespoke modern web experience engineered with high-performance responsive layouts, seamless transitions, and instant portfolio discovery.',
  design:
    'Warm minimalist luxury aesthetic, muted architectural tones, elegant typography, generous whitespace, and delicate micro-interactions.',
  gallery: [
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=75&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=75&auto=format&fit=crop',
  ],
};

const FAQ_DATA = [
  {
    id: 'what-we-do',
    question: 'What does a digital agency actually do?',
    answer:
      'A digital agency helps businesses grow online through website design, e-commerce, SEO, digital marketing and video content. At Falcon Theory, we handle strategy, design, development and ongoing growth — all under one roof.',
  },
  {
    id: 'choose-agency',
    question: 'How do I choose the right digital agency for my business?',
    answer:
      'Look for proven work, a clear process and services that match your goals. Review their portfolio, ask about timelines and support, and make sure they understand your industry — not just design, but real business outcomes.',
  },
  {
    id: 'website',
    question: 'Does Falcon Theory build custom websites?',
    answer:
      'Yes. We build responsive, fast websites on WordPress, React and other modern stacks — from corporate sites and landing pages to full marketing websites designed to convert.',
  },
  {
    id: 'ecommerce',
    question: 'Can you build and scale an e-commerce store?',
    answer:
      'Absolutely. We design and develop online stores on Shopify, WooCommerce and custom platforms — with payment integration, product management and checkout flows built for sales and growth.',
  },
  {
    id: 'video',
    question: 'Do you offer video production and video shoots?',
    answer:
      'Yes. From brand films and product shoots to social content and personal branding videos — our team creates content that elevates your brand across every channel.',
  },
  {
    id: 'seo-marketing',
    question: 'Do you handle SEO and digital marketing?',
    answer:
      'Yes. Our team handles SEO, Google & Meta ad campaigns, social media strategy and performance tracking — so your website does not just look great, it drives measurable results.',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader Animation (0% -> 100%)
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPct = document.getElementById('preloader-percent');

  let pct = 0;
  const loadTimer = setInterval(() => {
    pct += Math.floor(Math.random() * 14) + 8;
    if (pct >= 100) {
      pct = 100;
      clearInterval(loadTimer);
      if (preloaderBar) preloaderBar.style.height = '100%';
      if (preloaderPct) preloaderPct.textContent = '100%';
      setTimeout(() => {
        if (preloader) {
          preloader.style.opacity = '0';
          setTimeout(() => preloader.remove(), 650);
        }
      }, 220);
    } else {
      if (preloaderBar) preloaderBar.style.height = `${pct}%`;
      if (preloaderPct) preloaderPct.textContent = `${pct}%`;
    }
  }, 45);

  // 2. Navbar Scroll Glass State & Mobile Menu
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('bg-[#022418]/85', 'backdrop-blur-xl', 'border-[#F5F2E8]/10');
      navbar.classList.remove('border-transparent');
    } else {
      navbar.classList.remove('bg-[#022418]/85', 'backdrop-blur-xl', 'border-[#F5F2E8]/10');
      navbar.classList.add('border-transparent');
    }
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // 3. Render 3-Column Video-Style Services (Branding, Transformation, Automation) + Touch-Animated Logo Modal
  const servicesContainer = document.getElementById('services-cards-container');

  function triggerWingLogoAnim(logoWrap) {
    if (!logoWrap) return;
    const svg = logoWrap.querySelector('.touch-wing-svg');
    if (svg) {
      svg.classList.remove('is-wing-lit');
      void svg.offsetWidth;
      svg.classList.add('is-wing-lit');
    }
    const ripple = document.createElement('span');
    ripple.className = 'about-wing-ripple';
    logoWrap.appendChild(ripple);
    setTimeout(() => ripple.remove(), 1200);
  }

  function renderServices() {
    if (!servicesContainer) return;
    servicesContainer.innerHTML = SERVICES_DATA.map((svc, idx) => `
      <article
        data-service-idx="${idx}"
        class="service-pillar-card luxury-card group relative rounded-2xl border border-[#D2B98F]/20 bg-[#021d14]/90 backdrop-blur-xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-500 hover:border-[#D2B98F]/70 hover:-translate-y-1.5 hover:shadow-[0_24px_65px_rgba(2,36,24,0.85),0_0_32px_rgba(210,185,143,0.16)]"
      >
        <div>
          <!-- Top Title + Divider + Touch/Hover Animated Falcon Theory Wing Logo (matching 2nd reference image) -->
          <div class="relative flex items-center justify-between gap-4 pb-6">
            <div class="flex-1">
              <h3 class="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-[0.06em] uppercase text-[#D2B98F] mb-4">
                ${svc.title}
              </h3>
              <div class="h-px w-full bg-[#F5F2E8]/45 group-hover:bg-[#D2B98F]/80 transition-colors duration-300"></div>
            </div>

            <!-- Interactive Falcon Theory Logo Emblem (visible solid #D2B98F on every hover / touch / click, no animation) -->
            <button
              type="button"
              aria-label="Falcon Theory Logo"
              class="service-wing-trigger relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
            >
              <svg class="service-card-wing w-14 h-14 sm:w-16 sm:h-16" viewBox="0 0 238.1817 267.2883" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="svcWingGrad-${idx}" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#B89B6A"/>
                    <stop offset="50%" stop-color="#D2B98F"/>
                    <stop offset="100%" stop-color="#E8D7B8"/>
                  </linearGradient>
                </defs>
                <path d="M 22.331 176.262 C 22.022 175.684, 21.208 172.202, 20.652 169.076 C 20.015 165.499, 20.000 156.434, 20.624 152.451 C 22.073 143.200, 25.246 135.102, 30.762 126.576 C 34.794 120.343, 41.205 113.344, 47.174 108.659 C 67.275 94.605, 76.931 89.398, 96.424 80.389 C 122.423 68.577, 165.940 49.206, 176.799 44.450 C 183.048 42.086, 197.874 34.812, 203.049 31.571 C 207.887 28.541, 209.680 27.225, 214.039 23.502 C 218.141 20.000, 218.182 20.006, 217.981 24.084 C 217.846 26.828, 217.590 28.415, 216.389 33.951 C 212.882 50.117, 204.534 62.802, 192.508 70.235 C 178.917 77.555, 137.049 95.284, 112.181 105.627 C 81.084 118.812, 66.880 126.000, 62.424 128.572 C 41.771 140.490, 29.157 155.118, 24.801 172.201 C 23.894 175.758, 23.526 176.701, 23.047 176.701 Z" fill="url(#svcWingGrad-${idx})" fill-opacity="0" stroke="#D2B98F" stroke-opacity="0.85" stroke-width="7.5"/>
                <path d="M 35.094 211.979 C 34.557 211.647, 33.311 206.149, 32.680 201.326 C 31.437 191.825, 33.537 180.098, 37.917 172.076 C 44.014 160.582, 51.804 152.746, 62.049 146.073 C 78.679 136.364, 109.299 122.820, 144.549 108.459 C 156.382 103.951, 167.430 99.343, 172.674 97.036 C 177.753 94.801, 185.128 90.540, 189.549 87.286 C 193.348 84.489, 193.549 84.463, 193.549 86.753 C 193.549 91.538, 189.924 103.610, 186.848 109.076 C 179.973 121.287, 171.715 128.573, 157.799 134.706 C 131.799 144.978, 98.549 157.701, 77.549 166.718 C 66.932 172.002, 60.947 175.617, 57.424 178.285 C 46.699 186.404, 39.788 196.570, 36.833 208.576 C 36.048 211.762, 35.735 212.375, 35.094 211.979 Z" fill="url(#svcWingGrad-${idx})" fill-opacity="0" stroke="#D2B98F" stroke-opacity="0.85" stroke-width="7.5"/>
                <path d="M 47.408 246.077 C 45.341 238.848, 44.345 224.737, 44.856 222.201 C 46.244 215.310, 49.534 208.196, 56.494 197.451 C 63.542 189.273, 70.984 184.129, 84.506 178.088 C 109.299 168.054, 145.203 154.754, 161.110 146.294 C 162.514 145.150, 163.753 145.359, 163.417 146.682 C 162.536 151.751, 158.726 162.092, 156.870 165.451 C 153.242 172.019, 147.476 178.577, 141.846 182.539 C 134.230 187.899, 129.627 189.902, 109.299 196.701 C 87.799 204.333, 70.507 211.823, 67.674 213.953 C 59.450 220.138, 52.434 229.840, 50.795 237.292 C 49.613 241.854, 49.384 243.028, 48.902 246.138 C 48.724 247.288, 47.900 247.254, 47.408 246.077 Z" fill="url(#svcWingGrad-${idx})" fill-opacity="0" stroke="#D2B98F" stroke-opacity="0.85" stroke-width="7.5"/>
              </svg>
            </button>
          </div>

          <!-- Large Number (01, 02, 03) -->
          <div class="pt-1 pb-4">
            <span class="font-display text-4xl sm:text-5xl font-light text-[#F5F2E8]/85 group-hover:text-[#D2B98F] transition-colors tracking-tight">${svc.num}</span>
          </div>

          <!-- Description -->
          <p class="text-xs sm:text-sm text-[#F5F2E8]/80 leading-relaxed font-light mb-5">
            ${svc.description}
          </p>

          <!-- Service Capabilities List -->
          <div class="text-xs text-[#D2B98F]/90 leading-relaxed font-medium mb-6">
            ${svc.capabilities.join(' <span class="mx-1 text-[#D2B98F]/45">•</span> ')}
          </div>
        </div>

        <!-- Bottom "Know More" Link (matching reference video & 2nd image) -->
        <div class="pt-2">
          <button
            type="button"
            data-know-more="${idx}"
            class="know-more-btn inline-flex items-center gap-2 text-sm font-medium text-[#F5F2E8] hover:text-[#D2B98F] border-b border-[#D2B98F] pb-1 transition-all cursor-pointer group/btn"
          >
            <span>Know More</span>
          </button>
        </div>
      </article>
    `).join('');

    servicesContainer.querySelectorAll('.service-wing-trigger').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('is-logo-active');
      });
      btn.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        btn.classList.toggle('is-logo-active');
      }, { passive: true });
    });

    servicesContainer.querySelectorAll('.service-pillar-card').forEach((card) => {
      const btn = card.querySelector('.service-wing-trigger');
      card.addEventListener('mouseenter', () => {
        if (btn) btn.classList.add('is-logo-active');
      });
      card.addEventListener('mouseleave', () => {
        if (btn) btn.classList.remove('is-logo-active');
      });
    });

    servicesContainer.querySelectorAll('[data-know-more]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-know-more'));
        openServiceModal(idx);
      });
    });
  }

  function openServiceModal(idx) {
    const svc = SERVICES_DATA[idx] || SERVICES_DATA[0];
    let modal = document.getElementById('service-inquiry-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'service-inquiry-modal';
      modal.className = 'fixed inset-0 z-[92] hidden items-center justify-center p-4 sm:p-6 bg-[#011c12]/92 backdrop-blur-xl';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-[#D2B98F]/35 bg-[#022418]/95 p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_45px_rgba(210,185,143,0.18)]">
        <!-- Touch / Hover Animated Falcon Theory Wing Logo Behind Form (replaces video's chess piece) -->
        <div id="modal-wing-hotspot" class="absolute inset-0 flex items-center justify-center pointer-events-auto cursor-pointer overflow-hidden rounded-3xl" title="Touch or hover to animate Falcon Theory Logo">
          <div id="modal-wing-ripple-box" class="relative w-[240px] sm:w-[320px] flex items-center justify-center opacity-30 hover:opacity-55 transition-opacity duration-500">
            <svg class="touch-wing-svg about-falcon-bg-wing w-full h-auto drop-shadow-[0_0_38px_rgba(210,185,143,0.45)]" viewBox="0 0 238.1817 267.2883" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="modalWingGold" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#B89B6A" stop-opacity="0.45" />
                  <stop offset="50%" stop-color="#D2B98F" stop-opacity="0.65" />
                  <stop offset="100%" stop-color="#E8D7B8" stop-opacity="0.3" />
                </linearGradient>
              </defs>
              <path class="bg-feather-1" d="M 22.331 176.262 C 22.022 175.684, 21.208 172.202, 20.652 169.076 C 20.015 165.499, 20.000 156.434, 20.624 152.451 C 22.073 143.200, 25.246 135.102, 30.762 126.576 C 34.794 120.343, 41.205 113.344, 47.174 108.659 C 67.275 94.605, 76.931 89.398, 96.424 80.389 C 122.423 68.577, 165.940 49.206, 176.799 44.450 C 183.048 42.086, 197.874 34.812, 203.049 31.571 C 207.887 28.541, 209.680 27.225, 214.039 23.502 C 218.141 20.000, 218.182 20.006, 217.981 24.084 C 217.846 26.828, 217.590 28.415, 216.389 33.951 C 212.882 50.117, 204.534 62.802, 192.508 70.235 C 178.917 77.555, 137.049 95.284, 112.181 105.627 C 81.084 118.812, 66.880 126.000, 62.424 128.572 C 41.771 140.490, 29.157 155.118, 24.801 172.201 C 23.894 175.758, 23.526 176.701, 23.047 176.701 Z" fill="url(#modalWingGold)" stroke="#D2B98F" stroke-opacity="0.45" stroke-width="1"/>
              <path class="bg-feather-2" d="M 35.094 211.979 C 34.557 211.647, 33.311 206.149, 32.680 201.326 C 31.437 191.825, 33.537 180.098, 37.917 172.076 C 44.014 160.582, 51.804 152.746, 62.049 146.073 C 78.679 136.364, 109.299 122.820, 144.549 108.459 C 156.382 103.951, 167.430 99.343, 172.674 97.036 C 177.753 94.801, 185.128 90.540, 189.549 87.286 C 193.348 84.489, 193.549 84.463, 193.549 86.753 C 193.549 91.538, 189.924 103.610, 186.848 109.076 C 179.973 121.287, 171.715 128.573, 157.799 134.706 C 131.799 144.978, 98.549 157.701, 77.549 166.718 C 66.932 172.002, 60.947 175.617, 57.424 178.285 C 46.699 186.404, 39.788 196.570, 36.833 208.576 C 36.048 211.762, 35.735 212.375, 35.094 211.979 Z" fill="url(#modalWingGold)" stroke="#D2B98F" stroke-opacity="0.4" stroke-width="1"/>
              <path class="bg-feather-3" d="M 47.408 246.077 C 45.341 238.848, 44.345 224.737, 44.856 222.201 C 46.244 215.310, 49.534 208.196, 56.494 197.451 C 63.542 189.273, 70.984 184.129, 84.506 178.088 C 109.299 168.054, 145.203 154.754, 161.110 146.294 C 162.514 145.150, 163.753 145.359, 163.417 146.682 C 162.536 151.751, 158.726 162.092, 156.870 165.451 C 153.242 172.019, 147.476 178.577, 141.846 182.539 C 134.230 187.899, 129.627 189.902, 109.299 196.701 C 87.799 204.333, 70.507 211.823, 67.674 213.953 C 59.450 220.138, 52.434 229.840, 50.795 237.292 C 49.613 241.854, 49.384 243.028, 48.902 246.138 C 48.724 247.288, 47.900 247.254, 47.408 246.077 Z" fill="url(#modalWingGold)" stroke="#E8D7B8" stroke-opacity="0.35" stroke-width="1"/>
            </svg>
          </div>
        </div>

        <div class="relative z-10 flex items-center justify-between gap-4 pb-6 border-b border-[#D2B98F]/20">
          <div>
            <span class="text-[10px] font-mono uppercase tracking-[0.26em] text-[#D2B98F]">${svc.num} // ${svc.title}</span>
            <h3 class="font-display text-2xl sm:text-3xl font-bold text-[#F5F2E8] mt-1">${svc.modalTitle}</h3>
          </div>
          <button id="close-service-modal" type="button" aria-label="Close Service Modal" class="w-10 h-10 rounded-full border border-[#D2B98F]/35 bg-[#043322]/80 hover:bg-[#D2B98F] hover:text-[#022418] text-[#D2B98F] flex items-center justify-center transition-colors">
            ✕
          </button>
        </div>

        <form id="service-modal-form" class="relative z-10 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" required placeholder="Full name *" class="w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none" />
          <input type="text" placeholder="Primary Social Media Handle" class="w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none" />
          <input type="email" required placeholder="Email ID *" class="w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none" />
          <input type="text" placeholder="How did you hear about us?" class="w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none" />
          <input type="tel" placeholder="Mobile Number" class="w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none" />
          <select class="w-full px-4 py-3 rounded-xl bg-[#021711]/90 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#D2B98F] outline-none">
            ${SERVICES_DATA.map((s, i) => `<option value="${s.title}" ${i === idx ? 'selected' : ''}>${s.num} — ${s.title}</option>`).join('')}
          </select>
          <input type="url" placeholder="Business website" class="w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none" />
          <input type="text" placeholder="What do you want to accomplish?" class="w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none" />
          <textarea rows="3" placeholder="Tell us about your project..." class="sm:col-span-2 w-full px-4 py-3 rounded-xl bg-[#021711]/75 border border-[#D2B98F]/25 focus:border-[#D2B98F] text-sm text-[#F5F2E8] placeholder-[#F5F2E8]/40 outline-none"></textarea>
          <div class="sm:col-span-2 flex items-center justify-between pt-2">
            <span id="service-modal-status" class="text-xs font-mono text-[#D2B98F]"></span>
            <button type="submit" class="btn-indigo px-8 py-3 rounded-full text-xs sm:text-sm font-semibold">
              Submit Inquiry →
            </button>
          </div>
        </form>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    const rippleBox = document.getElementById('modal-wing-ripple-box');
    const hotspot = document.getElementById('modal-wing-hotspot');
    if (hotspot && rippleBox) {
      triggerWingLogoAnim(rippleBox);
      hotspot.addEventListener('click', () => triggerWingLogoAnim(rippleBox));
      hotspot.addEventListener('mouseenter', () => triggerWingLogoAnim(rippleBox));
      hotspot.addEventListener('touchstart', () => triggerWingLogoAnim(rippleBox), { passive: true });
    }

    const closeBtn = document.getElementById('close-service-modal');
    const closeServiceModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    };
    if (closeBtn) closeBtn.addEventListener('click', closeServiceModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeServiceModal();
    });

    const form = document.getElementById('service-modal-form');
    const status = document.getElementById('service-modal-status');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (rippleBox) triggerWingLogoAnim(rippleBox);
        if (status) status.textContent = '✓ Inquiry received! Falcon Theory will reach out shortly.';
        form.reset();
        setTimeout(closeServiceModal, 1600);
      });
    }
  }

  document.querySelectorAll('[data-service-jump]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.getAttribute('data-service-jump'));
      if (servicesContainer) {
        servicesContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      setTimeout(() => openServiceModal(idx), 350);
    });
  });

  renderServices();

  // 4. Kebani Case Study Modal
  const openModalBtn = document.getElementById('open-case-study-btn');
  const caseModal = document.getElementById('case-modal');
  const caseModalContent = document.getElementById('case-modal-content');
  const closeCaseModalBtn = document.getElementById('close-case-modal');

  function openCaseModal(work) {
    if (!caseModal || !caseModalContent) return;
    const sections = [
      { title: 'Challenge', content: work.challenge },
      { title: 'Strategy', content: work.strategy },
      { title: 'Solution', content: work.solution },
      { title: 'Design', content: work.design },
    ];

    caseModalContent.innerHTML = `
      <!-- Hero Banner (matches falcontheory.in/work/kebani) -->
      <section class="relative h-[46vh] sm:h-[54vh] overflow-hidden rounded-t-3xl">
        <img src="${work.image}" alt="${work.name}" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#022418] via-[#022418]/50 to-[#022418]/20"></div>
        <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-12">
          <div class="flex items-center gap-3 mb-3">
            <span class="text-[10px] font-mono tracking-[0.3em] uppercase text-[#F5F2E8]">${work.category}</span>
            <span class="text-[#F5F2E8]/30">·</span>
            <span class="text-[10px] font-mono tracking-[0.2em] text-[#F5F2E8]/50">${work.year}</span>
          </div>
          <h2 class="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F2E8]">${work.name}</h2>
          <p class="mt-2.5 text-xs sm:text-sm text-[#F5F2E8]/65 max-w-xl font-light">${work.shortDesc}</p>
          <div class="mt-5 flex flex-wrap items-center gap-3">
            <a href="${work.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-indigo inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-[#F5F2E8]">
              <span>Visit Live Website</span>
              <span>↗</span>
            </a>
            <span class="text-xs font-mono text-[#F5F2E8] bg-[#F5F2E8]/10 px-3.5 py-1.5 rounded-full border border-indigo-400/25">
              ${work.liveUrl.replace('https://', '')}
            </span>
          </div>
        </div>
      </section>

      <!-- 4-Column Metadata Bar -->
      <section class="py-10 px-6 sm:px-10 lg:px-12 bg-black border-b border-[#F5F2E8]/10">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <span class="text-[10px] font-mono tracking-[0.25em] uppercase text-[#F5F2E8]/80">Client</span>
            <p class="mt-1.5 text-sm text-[#F5F2E8]/85 font-medium">${work.client}</p>
          </div>
          <div>
            <span class="text-[10px] font-mono tracking-[0.25em] uppercase text-[#F5F2E8]/80">Industry</span>
            <p class="mt-1.5 text-sm text-[#F5F2E8]/85 font-medium">${work.industry}</p>
          </div>
          <div>
            <span class="text-[10px] font-mono tracking-[0.25em] uppercase text-[#F5F2E8]/80">Category</span>
            <p class="mt-1.5 text-sm text-[#F5F2E8]/85 font-medium">${work.category}</p>
          </div>
          <div>
            <span class="text-[10px] font-mono tracking-[0.25em] uppercase text-[#F5F2E8]/80">Year</span>
            <p class="mt-1.5 text-sm text-[#F5F2E8]/85 font-medium">${work.year}</p>
          </div>
        </div>
      </section>

      <!-- Challenge / Strategy / Solution / Design -->
      ${sections
        .map(
          (sec, idx) => `
        <section class="py-10 sm:py-12 px-6 sm:px-10 lg:px-12 ${idx % 2 === 0 ? 'bg-[#022418]' : 'bg-black'} border-b border-[#F5F2E8]/5">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <div class="lg:col-span-4">
              <h3 class="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-[#F5F2E8]">${sec.title}</h3>
              <div class="mt-3 h-px w-10 bg-[#F5F2E8]"></div>
            </div>
            <div class="lg:col-span-8">
              <p class="text-xs sm:text-sm text-[#F5F2E8]/65 leading-relaxed font-light">${sec.content}</p>
            </div>
          </div>
        </section>
      `
        )
        .join('')}

      <!-- Technology -->
      <section class="py-10 px-6 sm:px-10 lg:px-12 bg-black border-b border-[#F5F2E8]/5">
        <h3 class="font-display text-lg font-bold uppercase tracking-tight text-[#F5F2E8]">Technology</h3>
        <div class="mt-2.5 h-px w-10 bg-[#F5F2E8]"></div>
        <div class="mt-5 flex flex-wrap gap-2.5">
          ${work.tags
            .map(
              (t) =>
                `<span class="px-4 py-1.5 text-xs font-mono tracking-wider uppercase border border-[#F5F2E8]/10 text-[#F5F2E8]/70 rounded-full bg-[#F5F2E8]/[0.03]">${t}</span>`
            )
            .join('')}
        </div>
      </section>

      <!-- Results -->
      <section class="py-10 px-6 sm:px-10 lg:px-12 bg-[#022418] border-b border-[#F5F2E8]/5">
        <h3 class="font-display text-lg font-bold uppercase tracking-tight text-[#F5F2E8]">Results</h3>
        <div class="mt-2.5 h-px w-10 bg-[#F5F2E8]"></div>
        <div class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${work.results
            .map(
              (r) => `
            <div class="border border-[#F5F2E8]/10 p-5 text-center rounded-2xl bg-[#F5F2E8]/[0.02]">
              <div class="font-display text-2xl sm:text-3xl font-bold text-[#F5F2E8]">${r.value}</div>
              <div class="mt-1.5 text-[10px] tracking-[0.22em] font-mono uppercase text-[#F5F2E8]/45">${r.label}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Spatial Visual Gallery -->
      <section class="py-10 px-6 sm:px-10 lg:px-12 bg-black border-b border-[#F5F2E8]/5 space-y-4">
        ${work.gallery
          .map(
            (imgUrl, i) => `
          <div class="overflow-hidden rounded-2xl border border-[#F5F2E8]/10">
            <img src="${imgUrl}" alt="${work.name} gallery ${i + 1}" loading="lazy" class="w-full h-64 sm:h-80 object-cover hover:scale-[1.02] transition-transform duration-700" />
          </div>
        `
          )
          .join('')}
      </section>

      <!-- Bottom CTA -->
      <section class="py-12 px-6 sm:px-10 text-center bg-[#022418] rounded-b-3xl">
        <h3 class="font-editorial text-3xl sm:text-4xl text-[#F5F2E8] mb-3">Want a digital presence of this caliber?</h3>
        <p class="text-xs sm:text-sm text-[#F5F2E8]/55 max-w-md mx-auto mb-6 font-light">
          Let's build an elevated website and digital growth engine for your brand.
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <a href="#contact" id="modal-start-project" class="btn-indigo px-6 py-2.5 rounded-full text-xs font-semibold text-[#F5F2E8]">Start a Project →</a>
          <button id="modal-back-work" class="px-6 py-2.5 rounded-full border border-[#F5F2E8]/15 bg-[#F5F2E8]/[0.04] text-xs font-medium text-[#F5F2E8] hover:border-[#F5F2E8]/55 transition-colors">Back to Work</button>
        </div>
      </section>
    `;
    caseModal.classList.remove('hidden');
    caseModal.classList.add('flex');

    const closeAll = () => {
      caseModal.classList.add('hidden');
      caseModal.classList.remove('flex');
    };
    const backBtn = document.getElementById('modal-back-work');
    const startBtn = document.getElementById('modal-start-project');
    if (backBtn) backBtn.addEventListener('click', closeAll);
    if (startBtn) startBtn.addEventListener('click', closeAll);
  }

  if (openModalBtn) {
    openModalBtn.addEventListener('click', () => openCaseModal(KEBANI_WORK));
  }
  if (closeCaseModalBtn && caseModal) {
    closeCaseModalBtn.addEventListener('click', () => {
      caseModal.classList.add('hidden');
      caseModal.classList.remove('flex');
    });
    caseModal.addEventListener('click', (e) => {
      if (e.target === caseModal) {
        caseModal.classList.add('hidden');
        caseModal.classList.remove('flex');
      }
    });
  }

  // 5. Render Interactive FAQ Accordion
  let openFaqId = 'website';
  const faqContainer = document.getElementById('faq-container');

  function renderFaq() {
    if (!faqContainer) return;
    faqContainer.innerHTML = FAQ_DATA.map((item) => {
      const isOpen = item.id === openFaqId;
      return `
        <div class="rounded-2xl border ${
          isOpen ? 'border-[#F5F2E8]/50 bg-[#F5F2E8]/[0.06]' : 'border-[#F5F2E8]/10 bg-[#F5F2E8]/[0.02]'
        } transition-all duration-300">
          <button
            data-faq-id="${item.id}"
            class="faq-toggle w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
          >
            <span class="font-display text-sm sm:text-base font-medium text-[#F5F2E8]">${item.question}</span>
            <span class="w-7 h-7 rounded-full border border-[#F5F2E8]/15 flex items-center justify-center text-xs text-[#F5F2E8] shrink-0 transition-transform ${
              isOpen ? 'rotate-45 bg-[#F5F2E8]/15' : ''
            }">+</span>
          </button>
          ${
            isOpen
              ? `<div class="px-6 pb-5 text-xs sm:text-sm text-[#F5F2E8]/65 leading-relaxed font-light">${item.answer}</div>`
              : ''
          }
        </div>
      `;
    }).join('');

    faqContainer.querySelectorAll('.faq-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-faq-id');
        openFaqId = openFaqId === id ? null : id;
        renderFaq();
      });
    });
  }
  renderFaq();

  // 6. Live Real-Time IST Clock
  const clockEl = document.getElementById('live-clock');
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    clockEl.textContent = formatted.toUpperCase();
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 7. Contact Form Submission Feedback
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.classList.remove('hidden');
      contactForm.reset();
      setTimeout(() => formStatus.classList.add('hidden'), 5000);
    });
  }

  // 8. Scroll Progress Bar
  const scrollProgress = document.getElementById('scroll-progress');
  if (scrollProgress) {
    window.addEventListener(
      'scroll',
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pctScrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        scrollProgress.style.width = `${Math.min(100, Math.max(0, pctScrolled))}%`;
      },
      { passive: true }
    );
  }

  // 9. Auto-tag Subpage Sections & Scroll-Reveal Observer (.reveal-up, .reveal-scale, .reveal-wing)
  document.querySelectorAll('section h2, section .team-card, section .luxury-card, footer .grid > div').forEach((el, idx) => {
    if (
      !el.classList.contains('reveal-up') &&
      !el.classList.contains('reveal-scale') &&
      !el.classList.contains('reveal-wing') &&
      !el.closest('#hero')
    ) {
      el.classList.add('reveal-wing');
      if (idx % 3 === 1) el.classList.add('delay-100');
      if (idx % 3 === 2) el.classList.add('delay-200');
    }
  });

  const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-wing');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');
    const revealVisibleInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 80) {
          el.classList.add('is-visible');
        }
      });
    };
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 100px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
    window.addEventListener('scroll', revealVisibleInView, { passive: true });
    revealVisibleInView();
  }

  // 10. Luxury Card Cursor Spotlight
  document.querySelectorAll('.luxury-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  // 11. Animated Metric Counters ([data-count-to])
  const countEls = document.querySelectorAll('[data-count-to]');
  if (countEls.length > 0) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count-to') || '0', 10);
          const suffix = el.getAttribute('data-count-suffix') || '';
          const duration = 1200;
          const start = performance.now();
          function step(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = Math.round(target * eased);
            el.innerHTML = `${val}<span class="text-[#F5F2E8]">${suffix}</span>`;
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );
    countEls.forEach((el) => countObserver.observe(el));
  }

  // 12. About Us Accordion (Our Mission, Our Vision, Our Core Values) + Centered Falcon Wing Click/Touch Animation
  const aboutTriggers = document.querySelectorAll('[data-about-trigger]');
  const aboutSection = document.getElementById('about');
  const aboutWingLogo = document.querySelector('.about-falcon-bg-wing');
  const wingRippleLayer = document.getElementById('about-wing-ripple-layer');

  function triggerFalconWingAnimation() {
    if (aboutWingLogo) {
      aboutWingLogo.classList.remove('is-wing-lit');
      void aboutWingLogo.offsetWidth; // restart keyframe
      aboutWingLogo.classList.add('is-wing-lit');
      clearTimeout(aboutWingLogo._litTimer);
      aboutWingLogo._litTimer = setTimeout(() => {
        aboutWingLogo.classList.remove('is-wing-lit');
      }, 1200);
    }

    if (wingRippleLayer) {
      const ripple = document.createElement('div');
      ripple.className = 'about-wing-ripple';
      wingRippleLayer.appendChild(ripple);
      setTimeout(() => ripple.remove(), 1250);
    }
  }

  if (aboutTriggers.length > 0) {
    aboutTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('[data-about-item]');
        if (!item) return;
        const isOpen = item.getAttribute('data-open') === 'true';

        // Close all items first (accordion behavior)
        document.querySelectorAll('[data-about-item]').forEach((el) => {
          el.setAttribute('data-open', 'false');
          const panel = el.querySelector('[data-about-panel]');
          const symbol = el.querySelector('[data-about-symbol]');
          if (panel) panel.classList.add('hidden');
          if (symbol) symbol.textContent = '+';
        });

        // Open clicked item if it was closed
        if (!isOpen) {
          item.setAttribute('data-open', 'true');
          const panel = item.querySelector('[data-about-panel]');
          const symbol = item.querySelector('[data-about-symbol]');
          if (panel) panel.classList.remove('hidden');
          if (symbol) symbol.textContent = '−';
        }

        triggerFalconWingAnimation();
      });
    });
  }

  if (aboutSection) {
    aboutSection.addEventListener('touchstart', () => triggerFalconWingAnimation(), { passive: true });
  }

  // 13. Header Menu Drawer Toggle (Screenshot-2 Style "Menu ≡")
  const menuDrawerBtn = document.getElementById('menu-drawer-btn');
  const menuDrawer = document.getElementById('menu-drawer');
  const menuDrawerClose = document.getElementById('menu-drawer-close');

  function openMenuDrawer() {
    if (!menuDrawer) return;
    menuDrawer.classList.remove('hidden');
    requestAnimationFrame(() => {
      menuDrawer.classList.remove('opacity-0');
    });
  }

  function closeMenuDrawer() {
    if (!menuDrawer) return;
    menuDrawer.classList.add('opacity-0');
    setTimeout(() => {
      menuDrawer.classList.add('hidden');
    }, 250);
  }

  if (menuDrawerBtn && menuDrawer) {
    menuDrawerBtn.addEventListener('click', openMenuDrawer);
  }
  if (menuDrawerClose) {
    menuDrawerClose.addEventListener('click', closeMenuDrawer);
  }
  if (menuDrawer) {
    menuDrawer.addEventListener('click', (e) => {
      if (e.target === menuDrawer) closeMenuDrawer();
    });
    menuDrawer.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', closeMenuDrawer);
    });
  }

  // 14. Light Falcon Feather Effect on Mouse Click (All Pages)
  const FEATHER_SVG = `
    <svg viewBox="0 0 238.1817 267.2883" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
      <path d="M 22.331 176.262 C 22.022 175.684, 21.208 172.202, 20.652 169.076 C 20.015 165.499, 20.000 156.434, 20.624 152.451 C 22.073 143.200, 25.246 135.102, 30.762 126.576 C 34.794 120.343, 41.205 113.344, 47.174 108.659 C 67.275 94.605, 76.931 89.398, 96.424 80.389 C 122.423 68.577, 165.940 49.206, 176.799 44.450 C 183.048 42.086, 197.874 34.812, 203.049 31.571 C 207.887 28.541, 209.680 27.225, 214.039 23.502 C 218.141 20.000, 218.182 20.006, 217.981 24.084 C 217.846 26.828, 217.590 28.415, 216.389 33.951 C 212.882 50.117, 204.534 62.802, 192.508 70.235 C 178.917 77.555, 137.049 95.284, 112.181 105.627 C 81.084 118.812, 66.880 126.000, 62.424 128.572 C 41.771 140.490, 29.157 155.118, 24.801 172.201 C 23.894 175.758, 23.526 176.701, 23.047 176.701 Z" fill="currentColor"/>
      <path d="M 35.094 211.979 C 34.557 211.647, 33.311 206.149, 32.680 201.326 C 31.437 191.825, 33.537 180.098, 37.917 172.076 C 44.014 160.582, 51.804 152.746, 62.049 146.073 C 78.679 136.364, 109.299 122.820, 144.549 108.459 C 156.382 103.951, 167.430 99.343, 172.674 97.036 C 177.753 94.801, 185.128 90.540, 189.549 87.286 C 193.348 84.489, 193.549 84.463, 193.549 86.753 C 193.549 91.538, 189.924 103.610, 186.848 109.076 C 179.973 121.287, 171.715 128.573, 157.799 134.706 C 131.799 144.978, 98.549 157.701, 77.549 166.718 C 66.932 172.002, 60.947 175.617, 57.424 178.285 C 46.699 186.404, 39.788 196.570, 36.833 208.576 C 36.048 211.762, 35.735 212.375, 35.094 211.979 Z" fill="currentColor" opacity="0.75"/>
    </svg>
  `;

  document.addEventListener('click', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    if (x === 0 && y === 0) return;

    const bursts = [
      { tx: -18, ty: -34, rStart: -12, rEnd: -34, size: 18, color: 'text-[#D2B98F]/90' },
      { tx: 16, ty: -38, rStart: 10, rEnd: 32, size: 20, color: 'text-[#E8D7B8]/85' },
    ];

    bursts.forEach((b, i) => {
      const f = document.createElement('div');
      f.className = `click-wing-feather ${b.color}`;
      f.style.left = `${x}px`;
      f.style.top = `${y}px`;
      f.style.width = `${b.size}px`;
      f.style.height = `${b.size}px`;
      f.style.setProperty('--tx', `${b.tx}px`);
      f.style.setProperty('--ty', `${b.ty}px`);
      f.style.setProperty('--r-start', `${b.rStart}deg`);
      f.style.setProperty('--r-end', `${b.rEnd}deg`);
      f.style.animationDelay = `${i * 0.05}s`;
      f.innerHTML = FEATHER_SVG;
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 1250);
    });
  });

  // 15. Soft Emerald Cursor Aura Follower (Desktop, All Pages)
  if (window.matchMedia('(pointer: fine)').matches && !document.getElementById('cursor-aura')) {
    const aura = document.createElement('div');
    aura.id = 'cursor-aura';
    document.body.appendChild(aura);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    }, { passive: true });

    function tickAura() {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      aura.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(tickAura);
    }
    requestAnimationFrame(tickAura);
  }

  // 16. 3D Perspective Card Tilt + Magnetic Primary CTA Buttons (All Pages)
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.luxury-card, .team-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.btn-indigo').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0) scale(1.02)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 17. Connect Social Media Icons Across All Pages (Footer & Subpage Navbars)
  const SOCIAL_LINKS_HTML = `
    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="w-8 h-8 rounded-full border border-[#F5F2E8]/15 bg-[#043322]/60 hover:border-[#F5F2E8] hover:text-[#F5F2E8] flex items-center justify-center transition-all hover:-translate-y-0.5">
      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
    </a>
    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="w-8 h-8 rounded-full border border-[#F5F2E8]/15 bg-[#043322]/60 hover:border-[#F5F2E8] hover:text-[#F5F2E8] flex items-center justify-center transition-all hover:-translate-y-0.5">
      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
    </a>
    <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X" class="w-8 h-8 rounded-full border border-[#F5F2E8]/15 bg-[#043322]/60 hover:border-[#F5F2E8] hover:text-[#F5F2E8] flex items-center justify-center transition-all hover:-translate-y-0.5">
      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    </a>
    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="w-8 h-8 rounded-full border border-[#F5F2E8]/15 bg-[#043322]/60 hover:border-[#F5F2E8] hover:text-[#F5F2E8] flex items-center justify-center transition-all hover:-translate-y-0.5">
      <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
    </a>
    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-8 h-8 rounded-full border border-[#F5F2E8]/15 bg-[#043322]/60 hover:border-[#F5F2E8] hover:text-[#F5F2E8] flex items-center justify-center transition-all hover:-translate-y-0.5">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
    </a>
  `;

  const footerBottom = document.querySelector('footer .pt-8');
  if (footerBottom && !footerBottom.querySelector('.footer-social-bar')) {
    const socialWrap = document.createElement('div');
    socialWrap.className = 'footer-social-bar flex items-center gap-2.5 text-[#D2B98F]/85';
    socialWrap.innerHTML = SOCIAL_LINKS_HTML;
    footerBottom.insertBefore(socialWrap, footerBottom.lastElementChild);
  }

  // 18. Centered Animated Falcon Theory Wing Logo Across All Sections & Pages
  const CENTER_WING_SVG = (uid) => `
    <div class="section-center-wing absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-center z-0" aria-hidden="true">
      <div class="about-ambient-orb absolute w-[360px] sm:w-[440px] h-[360px] sm:h-[440px] rounded-full bg-[#D2B98F]/14 blur-[120px]"></div>
      <div class="relative w-[260px] sm:w-[380px] lg:w-[440px] flex items-center justify-center opacity-85">
        <svg class="about-falcon-bg-wing w-full h-auto drop-shadow-[0_0_36px_rgba(210,185,143,0.28)]" viewBox="0 0 238.1817 267.2883" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wingCenterGrad-${uid}" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#B89B6A" stop-opacity="0.22" />
              <stop offset="55%" stop-color="#D2B98F" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#E8D7B8" stop-opacity="0.08" />
            </linearGradient>
          </defs>
          <path class="bg-feather-1" d="M 22.331 176.262 C 22.022 175.684, 21.208 172.202, 20.652 169.076 C 20.015 165.499, 20.000 156.434, 20.624 152.451 C 22.073 143.200, 25.246 135.102, 30.762 126.576 C 34.794 120.343, 41.205 113.344, 47.174 108.659 C 67.275 94.605, 76.931 89.398, 96.424 80.389 C 122.423 68.577, 165.940 49.206, 176.799 44.450 C 183.048 42.086, 197.874 34.812, 203.049 31.571 C 207.887 28.541, 209.680 27.225, 214.039 23.502 C 218.141 20.000, 218.182 20.006, 217.981 24.084 C 217.846 26.828, 217.590 28.415, 216.389 33.951 C 212.882 50.117, 204.534 62.802, 192.508 70.235 C 178.917 77.555, 137.049 95.284, 112.181 105.627 C 81.084 118.812, 66.880 126.000, 62.424 128.572 C 41.771 140.490, 29.157 155.118, 24.801 172.201 C 23.894 175.758, 23.526 176.701, 23.047 176.701 Z" fill="url(#wingCenterGrad-${uid})" stroke="#D2B98F" stroke-opacity="0.3" stroke-width="0.9"/>
          <path class="bg-feather-2" d="M 35.094 211.979 C 34.557 211.647, 33.311 206.149, 32.680 201.326 C 31.437 191.825, 33.537 180.098, 37.917 172.076 C 44.014 160.582, 51.804 152.746, 62.049 146.073 C 78.679 136.364, 109.299 122.820, 144.549 108.459 C 156.382 103.951, 167.430 99.343, 172.674 97.036 C 177.753 94.801, 185.128 90.540, 189.549 87.286 C 193.348 84.489, 193.549 84.463, 193.549 86.753 C 193.549 91.538, 189.924 103.610, 186.848 109.076 C 179.973 121.287, 171.715 128.573, 157.799 134.706 C 131.799 144.978, 98.549 157.701, 77.549 166.718 C 66.932 172.002, 60.947 175.617, 57.424 178.285 C 46.699 186.404, 39.788 196.570, 36.833 208.576 C 36.048 211.762, 35.735 212.375, 35.094 211.979 Z" fill="url(#wingCenterGrad-${uid})" stroke="#D2B98F" stroke-opacity="0.26" stroke-width="0.9"/>
          <path class="bg-feather-3" d="M 47.408 246.077 C 45.341 238.848, 44.345 224.737, 44.856 222.201 C 46.244 215.310, 49.534 208.196, 56.494 197.451 C 63.542 189.273, 70.984 184.129, 84.506 178.088 C 109.299 168.054, 145.203 154.754, 161.110 146.294 C 162.514 145.150, 163.753 145.359, 163.417 146.682 C 162.536 151.751, 158.726 162.092, 156.870 165.451 C 153.242 172.019, 147.476 178.577, 141.846 182.539 C 134.230 187.899, 129.627 189.902, 109.299 196.701 C 87.799 204.333, 70.507 211.823, 67.674 213.953 C 59.450 220.138, 52.434 229.840, 50.795 237.292 C 49.613 241.854, 49.384 243.028, 48.902 246.138 C 48.724 247.288, 47.900 247.254, 47.408 246.077 Z" fill="url(#wingCenterGrad-${uid})" stroke="#E8D7B8" stroke-opacity="0.22" stroke-width="0.9"/>
        </svg>
      </div>
    </div>
  `;

  document.querySelectorAll('section').forEach((sec, idx) => {
    if (sec.id === 'hero' || sec.querySelector('.about-falcon-bg-wing')) return;
    if (getComputedStyle(sec).position === 'static') {
      sec.style.position = 'relative';
    }
    sec.insertAdjacentHTML('afterbegin', CENTER_WING_SVG(idx));
  });

  // 19. "Change the way you promote your brand." & "Say Hello" Forms
  document.querySelectorAll('.promote-brand-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.parentElement?.querySelector('.promote-brand-status');
      if (status) status.textContent = '✓ Thanks! Our team will reach out shortly.';
      form.reset();
    });
  });

  document.querySelectorAll('.say-hello-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.say-hello-status');
      if (status) status.textContent = '✓ Message sent! Falcon Theory will connect with you soon.';
      form.reset();
    });
  });

  // 20. Our Works Category Filter Tabs
  const filterBtns = document.querySelectorAll('[data-work-filter]');
  const workItems = document.querySelectorAll('.work-item[data-work-cat]');
  if (filterBtns.length && workItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-work-filter');
        filterBtns.forEach((b) => {
          b.classList.remove('bg-[#D2B98F]', 'text-[#022418]', 'font-semibold');
          b.classList.add('border', 'border-[#D2B98F]/35', 'text-[#D2B98F]');
        });
        btn.classList.add('bg-[#D2B98F]', 'text-[#022418]', 'font-semibold');
        btn.classList.remove('border', 'border-[#D2B98F]/35', 'text-[#D2B98F]');

        workItems.forEach((item) => {
          const itemCat = item.getAttribute('data-work-cat');
          item.style.display = cat === 'all' || itemCat === cat ? '' : 'none';
        });
      });
    });
  }
});
