// Apply the visitor's saved theme as soon as this script loads.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
} else {
  document.body.classList.remove("dark");
}

// Mobile navigation
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

// Dark/light theme toggle with localStorage persistence.
const themeToggle = document.querySelector("#theme-toggle");

function updateThemeButton() {
  const darkModeOn = document.body.classList.contains("dark");
  themeToggle.textContent = darkModeOn ? "☀ Light mode" : "☾ Dark mode";
  themeToggle.setAttribute("aria-label", darkModeOn ? "Switch to light mode" : "Switch to dark mode");
}
updateThemeButton();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const selectedTheme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("portfolio-theme", selectedTheme);
  updateThemeButton();
});

// Week 2 project cards and filters (kept in place).
const projects = [
  { title: "College Hack Finder", description: "A simple place to discover college hackathons and opportunities.", tags: ["HTML/CSS"], link: "https://college-hack-finder.netlify.app/" },
  { title: "HSC Chemistry Notes", description: "Study notes and revision support for HSC chemistry.", tags: ["HTML/CSS"], link: "https://hsc-chemistry-notes.netlify.app/" },
  { title: "Class Schedule Planner", description: "A planner concept for organising classes and study time.", tags: ["JavaScript"], link: "https://class-schedule-planner.netlify.app/" },
  { title: "CS Glossary", description: "A quick glossary of computer science terms.", tags: ["JavaScript"], link: "https://cs-glossary.netlify.app/" },
  { title: "Skill-share Community", description: "A community concept for sharing skills and learning together.", tags: ["HTML/CSS"], link: "https://skill-share-community.netlify.app/" },
  { title: "Korean Knowledge Hub", description: "A small knowledge hub for exploring Korean language and culture.", tags: ["HTML/CSS"], link: "https://korean-knowledge-hub.netlify.app/" },
  { title: "Everyday Gratitude Journal", description: "A journal concept for recording everyday moments.", tags: ["JavaScript"], link: "https://everyday-gratitude-journal.netlify.app/" },
  { title: "Eco Green Korea", description: "A website concept about eco-friendly living in Korea.", tags: ["HTML/CSS"], link: "https://eco-green-korea.netlify.app/" },
  { title: "Hongdae Art Gallery", description: "A virtual gallery inspired by Hongdae's creative scene.", tags: ["HTML/CSS"], link: "https://hongdae-art-gallery.netlify.app/" }
];

const projectGrid = document.querySelector("#project-grid");

function renderProjects(filter = "All") {
  const visibleProjects = filter === "All"
    ? projects
    : projects.filter((project) => project.tags.includes(filter));

  projectGrid.innerHTML = visibleProjects.map((project) => `
    <article class="project-card">
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.description)}</p>
      <div class="card-tags">${project.tags.map(escapeHTML).join(" · ")}</div>
      <a class="card-link" href="${project.link}" target="_blank" rel="noopener noreferrer">View project ↗</a>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-btn.active")?.classList.remove("active");
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});
renderProjects();

// Week 3: fetch and display real public repositories from GitHub.
const githubUsername = "gdht3343";
const repoGrid = document.querySelector("#repo-grid");
const repoStatus = document.querySelector("#repo-status");

async function loadRepos() {
  repoStatus.textContent = "Loading repositories...";
  repoStatus.className = "loading-message";
  repoGrid.innerHTML = "";

  try {
    const response = await fetch(
      `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`
    );

    if (!response.ok) {
      throw new Error(`GitHub returned status ${response.status}`);
    }

    const repos = await response.json();
    repos.sort((a, b) => b.stargazers_count - a.stargazers_count);

    if (!repos.length) {
      repoStatus.textContent = "No public repositories found yet.";
      return;
    }

    repoGrid.innerHTML = repos.slice(0, 12).map((repo) => `
      <article class="repo-card">
        <h3>${escapeHTML(repo.name)}</h3>
        <p>${escapeHTML(repo.description || "No description yet.")}</p>
        <div class="repo-meta">
          <span>Language: ${escapeHTML(repo.language || "Not specified")}</span>
          <span>★ ${repo.stargazers_count}</span>
        </div>
        <a class="card-link" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
      </article>
    `).join("");

    repoStatus.textContent = `Showing ${Math.min(repos.length, 12)} of ${repos.length} public repositories.`;
  } catch (error) {
    console.error("Unable to load GitHub repositories:", error);
    repoStatus.textContent = "Sorry, repositories could not be loaded right now. Please check your connection and try again later.";
    repoStatus.className = "error-message";
  }
}

loadRepos();
