const SOCIAL_ICONS = {
  github:    '🐙',
  linkedin:  '💼',
  instagram: '📸',
  twitter:   '🐦',
  youtube:   '▶️',
  blog:      '✍️',
};

const CONTACT_ICONS = {
  email:    { icon: '✉️', label: '이메일' },
  phone:    { icon: '📞', label: '전화번호' },
  location: { icon: '📍', label: '위치' },
};

function loadProfile() {
  if (typeof PROFILE === 'undefined') throw new Error('profile.js가 로드되지 않았습니다.');
  return PROFILE;
}

function applyTheme(theme) {
  if (!theme) return;
  const root = document.documentElement;
  if (theme.primaryColor)   root.style.setProperty('--primary',   theme.primaryColor);
  if (theme.secondaryColor) root.style.setProperty('--secondary', theme.secondaryColor);
}

function renderHero(data) {
  document.title = `${data.name} | 포트폴리오`;

  // 아바타
  if (data.avatar) {
    const img = document.getElementById('avatar');
    img.src = data.avatar;
    img.style.display = 'block';
    document.getElementById('avatarPlaceholder').style.display = 'none';
  }

  document.getElementById('heroName').textContent    = data.name;
  document.getElementById('heroTitle').textContent   = data.title;
  document.getElementById('heroTagline').textContent = data.tagline;
  document.getElementById('footerName').textContent  = `© ${new Date().getFullYear()} ${data.name}`;

  // 소셜 링크
  const container = document.getElementById('socialLinks');
  (data.social || []).forEach(s => {
    const a = document.createElement('a');
    a.href = s.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'social-btn';
    a.innerHTML = `<span>${SOCIAL_ICONS[s.icon] || '🔗'}</span>${s.name}`;
    container.appendChild(a);
  });
}

function renderAbout(data) {
  document.getElementById('aboutText').textContent = data.about;

  const list = document.getElementById('educationList');
  (data.education || []).forEach(edu => {
    const div = document.createElement('div');
    div.className = 'edu-item';
    div.innerHTML = `
      <div class="edu-school">${edu.school}</div>
      <div class="edu-major">${edu.major}</div>
      <div class="edu-period">${edu.period}</div>
    `;
    list.appendChild(div);
  });

  if (!data.education || data.education.length === 0) {
    document.getElementById('educationCard').style.display = 'none';
  }
}

function renderSkills(data) {
  const container = document.getElementById('skillGroups');
  (data.skills || []).forEach(group => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    const tags = group.items.map(item => `<span class="skill-tag">${item}</span>`).join('');
    card.innerHTML = `
      <div class="skill-category">${group.category}</div>
      <div class="skill-tags">${tags}</div>
    `;
    container.appendChild(card);
  });
}

function renderCareer(data) {
  const container = document.getElementById('careerList');
  (data.career || []).forEach(job => {
    const div = document.createElement('div');
    div.className = 'career-item';
    div.innerHTML = `
      <div class="career-company">${job.company}</div>
      <div class="career-position">${job.position}</div>
      <div class="career-period">${job.period}</div>
      <div class="career-desc">${job.description}</div>
    `;
    container.appendChild(div);
  });
}

function renderContact(data) {
  const list = document.getElementById('contactList');
  const contact = data.contact || {};

  Object.entries(CONTACT_ICONS).forEach(([key, meta]) => {
    if (!contact[key]) return;

    const li = document.createElement('li');
    const isEmail = key === 'email';
    const tag = isEmail ? 'a' : 'div';
    const el = document.createElement(tag);
    el.className = 'contact-item';
    if (isEmail) {
      el.href = `mailto:${contact[key]}`;
    }
    el.innerHTML = `
      <div class="contact-icon">${meta.icon}</div>
      <div>
        <div class="contact-label">${meta.label}</div>
        <div class="contact-value">${contact[key]}</div>
      </div>
    `;
    list.appendChild(el);
  });
}

function initScrollSpy() {
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    if (window.scrollY > 200) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function init() {
  try {
    const data = loadProfile();
    applyTheme(data.theme);
    renderHero(data);
    renderAbout(data);
    renderSkills(data);
    renderCareer(data);
    renderContact(data);
    initScrollSpy();
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', init);
