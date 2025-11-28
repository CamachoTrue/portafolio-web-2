AOS.init();

const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1";
const ITSON_ID = "252141";

async function loadProjects() {
    try {
        const res = await fetch(API_BASE + "/publicProjects/" + ITSON_ID);
        if (!res.ok) throw new Error("error");
        const projects = await res.json();
        renderProjects(projects);
    } catch (err) {
        console.error(err);
    }
}

function renderProjects(projects) {
    const container = document.getElementById("projects-container");
    container.innerHTML = projects.map(p => `
        <div class="project-card" data-aos="zoom-in">

            ${p.images && p.images.length > 0 ? 
                `<img src="${p.images[0]}" class="project-img">`
                :
                `<div class="no-img"></div>`
            }

            <h3>${p.title}</h3>
            <p>${p.description}</p>

            <div class="tech-list">
                ${p.technologies.map(t => `<span>${t}</span>`).join("")}
            </div>

            <a href="${p.repository}" target="_blank" class="repo-btn">Repositorio</a>
        </div>
    `).join("");
}

gsap.from(".hero-title", { opacity: 0, y: -40, duration: 1 });
gsap.from(".hero-subtitle", { opacity: 0, y: 20, duration: 1.1 });
gsap.from(".hero-btn", { opacity: 0, scale: 0.7, duration: 1.2 });

gsap.to(".holo-frame", {
    rotateY: 12,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

particlesJS("particles-js", {
    particles: {
        number: { value: 70 },
        color: { value: "#00eaff" },
        opacity: { value: 0.4 },
        size: { value: 3 },
        line_linked: { enable: true, color: "#00eaff", opacity: 0.3 },
        move: { enable: true, speed: 2 }
    }
});

loadProjects();
