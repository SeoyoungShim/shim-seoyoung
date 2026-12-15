
const themeToggle = document.querySelector('.theme-toggle');

// 저장된 화면 설정 불러오기
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
}

// 다크 모드 전환
themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

document.querySelectorAll('main section').forEach((section) => {
  section.classList.add('reveal');
  observer.observe(section);
});

const githubContainer = document.querySelector('#github-projects');

async function loadGithubProjects() {
  githubContainer.innerHTML = '<p>GitHub 프로젝트를 불러오는 중...</p>';

  try {
    const response = await fetch(
      'https://api.github.com/users/SeoyoungShim/repos'
    );

    if (!response.ok) {
      throw new Error('GitHub 정보를 불러오지 못했습니다.');
    }

    const projects = await response.json();

    if (projects.length === 0) {
      githubContainer.innerHTML = '<p>등록된 프로젝트가 없습니다.</p>';
      return;
    }

    githubContainer.innerHTML = projects.map(project => `
      <article>
        <h3>${project.name}</h3>
        <p>${project.description || '프로젝트 설명이 없습니다.'}</p>
        <a href="${project.html_url}" target="_blank">
          GitHub 바로가기 →
        </a>
      </article>
    `).join('');

  } catch (error) {
    githubContainer.innerHTML = `
      <p>프로젝트를 불러오지 못했습니다.</p>
      <button id="retry-button">다시 시도</button>
    `;

    document.querySelector('#retry-button')
      .addEventListener('click', loadGithubProjects);
  }
}

loadGithubProjects();

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = '모든 항목을 입력해 주세요.';
    return;
  }

  formStatus.textContent = `${name}님, 메시지가 작성되었습니다!`;
  contactForm.reset();
});
