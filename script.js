// Priyanka.exe — Week 2 JavaScript features

// 1. Project information lives here. Add a new object to add another project card.
const projects = [
  { title: "HSC Chemistry Notes", description: "HSC chemistry notes and study material.", tags: ["HTML/CSS"], link: "https://hsc-chemistry-notes.netlify.app/" },
  { title: "College Hack Finder", description: "Useful college tips, resources and student hacks.", tags: ["HTML/CSS", "JavaScript"], link: "https://college-hack-finder.netlify.app/" },
  { title: "Class Schedule Planner", description: "A weekly class schedule and study planner.", tags: ["HTML/CSS", "JavaScript"], link: "https://class-schedule-planner.netlify.app/" },
  { title: "Skill Share Community", description: "A community concept for sharing skills.", tags: ["HTML/CSS", "JavaScript"], link: "https://skill-share-community.netlify.app/" },
  { title: "Eco Green Korea", description: "South Korea's eco-innovation initiatives.", tags: ["HTML/CSS"], link: "https://eco-green-korea.netlify.app/" },
  { title: "Korean Knowledge Hub", description: "A category-based Korean knowledge quiz.", tags: ["HTML/CSS", "JavaScript"], link: "https://korean-knowledge-hub.netlify.app/" },
  { title: "Hongdae Art Gallery", description: "A space to explore and share artwork.", tags: ["HTML/CSS"], link: "https://hongdae-art-gallery.netlify.app/" },
  { title: "CS Glossary", description: "A glossary of computer-science terms.", tags: ["HTML/CSS", "JavaScript"], link: "https://cs-glossary.netlify.app/" },
  { title: "Everyday Gratitude Journal", description: "A simple daily gratitude journal.", tags: ["HTML/CSS", "JavaScript"], link: "https://everyday-gratitude-journal.netlify.app/" }
];

console.log("Priyanka.exe portfolio JavaScript is running!");

// 2. Mobile navigation: show or hide the menu when the button is clicked.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navlinks");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after choosing a navigation link.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

// 3. Create project cards from the projects array.
const projectsContainer = document.querySelector("#projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "All") {
  const matchingProjects = filter === "All"
    ? projects
    : projects.filter((project) => project.tags.includes(filter));

  projectsContainer.innerHTML = matchingProjects.map((project, index) => `
    <a href="${project.link}" target="_blank" rel="noopener noreferrer">
      <small>PROJECT ${(projects.indexOf(project) + 1).toString().padStart(2, "0")}</small>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <b>OPEN PROJECT ↗</b>
    </a>
  `).join("");
}

// 4. Filter buttons re-render only matching projects.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    renderProjects(selectedFilter);

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
  });
});

// Show all projects when the page first loads.
renderProjects();
