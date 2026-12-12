// Restore saved theme.
if(localStorage.getItem("portfolio-theme")==="dark") document.body.classList.add("dark");
const themeToggle=document.querySelector("#theme-toggle");
function updateThemeButton(){const dark=document.body.classList.contains("dark");themeToggle.textContent=dark?"☀ Light mode":"☾ Dark mode";themeToggle.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode")}
updateThemeButton();
themeToggle.addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("portfolio-theme",document.body.classList.contains("dark")?"dark":"light");updateThemeButton()});

// Mobile navigation.
const menuToggle=document.querySelector("#menu-toggle"),mainNav=document.querySelector("#main-nav");
menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");menuToggle.textContent=open?"✕":"☰"});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open navigation");menuToggle.textContent="☰"}));

// Project cards and filters.
const projects=[
{title:"College Hack Finder",description:"A place to discover college hackathons and opportunities.",tags:["HTML/CSS"],link:"https://college-hack-finder.netlify.app/"},
{title:"HSC Chemistry Notes",description:"Study notes and revision support for HSC chemistry.",tags:["HTML/CSS"],link:"https://hsc-chemistry-notes.netlify.app/"},
{title:"Class Schedule Planner",description:"A planner for organising classes and study time.",tags:["JavaScript"],link:"https://class-schedule-planner.netlify.app/"},
{title:"CS Glossary",description:"A quick glossary of computer science terms.",tags:["JavaScript"],link:"https://cs-glossary.netlify.app/"},
{title:"Skill-share Community",description:"A community concept for sharing skills and learning.",tags:["HTML/CSS"],link:"https://skill-share-community.netlify.app/"},
{title:"Korean Knowledge Hub",description:"A knowledge hub for exploring Korean language and culture.",tags:["HTML/CSS"],link:"https://korean-knowledge-hub.netlify.app/"},
{title:"Everyday Gratitude Journal",description:"A journal concept for recording everyday moments.",tags:["JavaScript"],link:"https://everyday-gratitude-journal.netlify.app/"},
{title:"Eco Green Korea",description:"A website concept about eco-friendly living in Korea.",tags:["HTML/CSS"],link:"https://eco-green-korea.netlify.app/"},
{title:"Hongdae Art Gallery",description:"A virtual gallery inspired by Hongdae's creative scene.",tags:["HTML/CSS"],link:"https://hongdae-art-gallery.netlify.app/"}
];
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const projectGrid=document.querySelector("#project-grid");
function renderProjects(filter="All"){const list=filter==="All"?projects:projects.filter(p=>p.tags.includes(filter));projectGrid.innerHTML=list.map(p=>`<article class="project-card"><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description)}</p><div class="card-tags">${p.tags.map(escapeHTML).join(" · ")}</div><a class="card-link" href="${p.link}" target="_blank" rel="noopener noreferrer">View project ↗</a></article>`).join("")}
document.querySelectorAll(".filter-btn").forEach(button=>button.addEventListener("click",()=>{document.querySelector(".filter-btn.active")?.classList.remove("active");button.classList.add("active");document.querySelectorAll(".filter-btn").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));renderProjects(button.dataset.filter)}));
renderProjects();

// Fetch public GitHub repositories.
const githubUsername="gdht3343",repoGrid=document.querySelector("#repo-grid"),repoStatus=document.querySelector("#repo-status");
async function loadRepos(){repoStatus.textContent="Loading repositories...";repoStatus.className="loading-message";repoGrid.innerHTML="";
try{const response=await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`);if(!response.ok)throw new Error(`GitHub returned status ${response.status}`);
const repos=await response.json();repos.sort((a,b)=>b.stargazers_count-a.stargazers_count);
if(!repos.length){repoStatus.textContent="No public repositories found yet.";return}
repoGrid.innerHTML=repos.slice(0,12).map(repo=>`<article class="repo-card"><h3>${escapeHTML(repo.name)}</h3><p>${escapeHTML(repo.description||"No description yet.")}</p><div class="repo-meta"><span>Language: ${escapeHTML(repo.language||"Not specified")}</span><span>★ ${repo.stargazers_count}</span></div><a class="card-link" href="${repo.html_url}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a></article>`).join("");
repoStatus.textContent=`Showing ${Math.min(repos.length,12)} of ${repos.length} public repositories.`;
}catch(error){console.error("Unable to load GitHub repositories:",error);repoStatus.textContent="Sorry, repositories could not be loaded right now. Please check your connection and try again later.";repoStatus.className="error-message"}}
loadRepos();

// Contact form validation. This demo does not send email.
const contactForm=document.querySelector("#contact-form"),formStatus=document.querySelector("#form-status");
const fields={
name:{input:document.querySelector("#contact-name"),error:document.querySelector("#name-error")},
email:{input:document.querySelector("#contact-email"),error:document.querySelector("#email-error")},
message:{input:document.querySelector("#contact-message"),error:document.querySelector("#message-error")}
};
function showFieldError(field,message){field.error.textContent=message;field.input.setAttribute("aria-invalid",message?"true":"false")}
function validEmail(email){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
contactForm.addEventListener("submit",event=>{event.preventDefault();const name=fields.name.input.value.trim(),email=fields.email.input.value.trim(),message=fields.message.input.value.trim();let valid=true;
Object.values(fields).forEach(field=>showFieldError(field,""));formStatus.textContent="";formStatus.classList.remove("error");
if(!name){showFieldError(fields.name,"Please enter your name.");valid=false}
if(!email){showFieldError(fields.email,"Please enter your email address.");valid=false}else if(!validEmail(email)){showFieldError(fields.email,"Please enter a valid email address.");valid=false}
if(!message){showFieldError(fields.message,"Please enter a message.");valid=false}else if(message.length<20){showFieldError(fields.message,"Your message must be at least 20 characters long.");valid=false}
if(!valid){formStatus.textContent="Please correct the highlighted fields.";formStatus.classList.add("error");contactForm.querySelector('[aria-invalid="true"]')?.focus();return}
formStatus.textContent="Thank you! Your form has been submitted successfully.";contactForm.reset();Object.values(fields).forEach(field=>field.input.setAttribute("aria-invalid","false"))
});
Object.values(fields).forEach(field=>field.input.addEventListener("input",()=>{showFieldError(field,"");formStatus.textContent="";formStatus.classList.remove("error")}));
