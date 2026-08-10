// script.js

// 1. Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => { preloader.style.display = 'none'; }, 800);
});

// 2. Custom Cursor
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});
// Add hover effect for links and buttons
const interactiveEls = document.querySelectorAll('a, button, input, textarea');
interactiveEls.forEach(el => {
    el.addEventListener('mouseenter', () => cursorGlow.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursorGlow.classList.remove('hovering'));
});

// 3. Theme Toggle (Dark/Light)
const themeToggle = document.getElementById('theme-toggle');
const htmlTag = document.documentElement;

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlTag.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlTag.setAttribute('data-theme', newTheme);
    
    // Switch icon
    const icon = themeToggle.querySelector('i');
    if(newTheme === 'light') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }

    // Refresh chart to match theme text colors
    updateChartTheme(newTheme);
});

// 4. Typing Effect for Hero
const typedTextSpan = document.getElementById('typed-text');
const words = ['Python', 'Machine Learning', 'Data Analytics', 'Statistical Modeling'];
const typingDelay = 100;
const erasingDelay = 60;
const newWordDelay = 2000;
let wordIndex = 0;
let charIndex = 0;

function type() {
    if(!typedTextSpan) return;
    if (charIndex < words[wordIndex].length) {
        typedTextSpan.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newWordDelay);
    }
}
function erase() {
    if(!typedTextSpan) return;
    if (charIndex > 0) {
        typedTextSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        wordIndex++;
        if (wordIndex >= words.length) wordIndex = 0;
        setTimeout(type, typingDelay + 500);
    }
}
setTimeout(type, 1500);

// 5. Three.js Background (Data Particles)
const initThreeJS = () => {
    const canvas = document.querySelector('#canvas-3d');
    if(!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particle Group
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800; // number of dots
    const posArray = new Float32Array(particlesCount * 3);

    for(let i=0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Transparent light blue material
    const material = new THREE.PointsMaterial({
        size: 0.015,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.6,
        sizeAttenuation: true
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    camera.position.z = 2;

    // Animation Loop
    let mouseX = 0; let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    const clock = new THREE.Clock();

    const tick = () => {
        const elapsedTime = clock.getElapsedTime();
        
        // Auto slow rotation
        particlesMesh.rotation.y = elapsedTime * 0.05;
        
        // Mouse parallax
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
        
        renderer.render(scene, camera);
        window.requestAnimationFrame(tick);
    }
    tick();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};
if(typeof THREE !== 'undefined') initThreeJS();

// 6. GSAP Animations (Smooth Scrolling & Reveals)
gsap.registerPlugin(ScrollTrigger);

// Navbar Scrolled State
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if(window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
});

// Fade-up Elements
const fadeElements = document.querySelectorAll('.fade-up');
fadeElements.forEach((el, index) => {
    // If it has a delay class (delay-1, delay-2), apply a GSAP delay
    let delayVal = 0;
    if(el.classList.contains('delay-1')) delayVal = 0.2;
    if(el.classList.contains('delay-2')) delayVal = 0.4;

    gsap.fromTo(el, 
        { opacity: 0, y: 50 },
        {
            opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: delayVal,
            scrollTrigger: {
                trigger: el,
                start: "top 85%", // Trigger when top of element is at 85% of screen
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Skill Bars Fill
const skillBars = document.querySelectorAll('.skill-bar .fill');
skillBars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    gsap.to(bar, {
        width: width, duration: 1.5, ease: "power3.out",
        scrollTrigger: {
            trigger: bar,
            start: "top 90%"
        }
    });
});

// 7. Vanilla Tilt for Projects
VanillaTilt.init(document.querySelectorAll(".hover-3d-tilt"), {
    max: 12,
    speed: 400,
    glare: true,
    "max-glare": 0.15,
    perspective: 1000
});

// 8. Project Filtering Logic
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterVal = btn.getAttribute('data-filter');

        // Re-query cards to include dynamic ones
        const allProjectCards = document.querySelectorAll('.project-card');

        allProjectCards.forEach(card => {
            if(filterVal === 'all' || card.getAttribute('data-category') === filterVal) {
                card.classList.remove('hide');
                gsap.fromTo(card, {scale: 0.8, opacity: 0}, {scale: 1, opacity: 1, duration: 0.4});
            } else {
                card.classList.add('hide');
            }
        });
    });
});

// 9. Chart.js Data Dashboard
let analyticsChart;
const initChart = () => {
    const ctx = document.getElementById('analyticsChart');
    if(!ctx) return;

    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Commits',
            data: [45, 60, 85, 50, 95, 120],
            borderColor: '#38bdf8', // neon-cyan
            backgroundColor: 'rgba(56, 189, 248, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#9333ea',
            pointRadius: 4
        }]
    };

    const config = {
        type: 'line',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { color: '#8b949e' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#8b949e' }
                }
            }
        }
    };

    analyticsChart = new Chart(ctx, config);
};
initChart();

const updateChartTheme = (theme) => {
    if(!analyticsChart) return;
    const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
    const textColor = theme === 'dark' ? '#8b949e' : '#57606a';
    
    analyticsChart.options.scales.x.ticks.color = textColor;
    analyticsChart.options.scales.y.ticks.color = textColor;
    analyticsChart.options.scales.y.grid.color = gridColor;
    analyticsChart.update();
};

// 10. Fetch Projects from Google Sheets
const fetchProjectsFromSheets = async () => {
    const sheetId = '1Ah4wGXfZ13EKx311LzuGXBE_KO_bThCwKQO519xyUXM';
    const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;

    try {
        const response = await fetch(csvUrl);
        const csvText = await response.text();
        
        Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            complete: function(results) {
                renderProjects(results.data);
            }
        });
    } catch (error) {
        console.error("Error fetching projects:", error);
    }
};

const renderProjects = (projects) => {
    const projectsGrid = document.querySelector('.projects-grid');
    if(!projectsGrid) return;

    const fragment = document.createDocumentFragment();

    projects.forEach((proj, index) => {
        if(!proj.Title) return;
        
        const delayClass = index % 3 === 1 ? 'delay-1' : (index % 3 === 2 ? 'delay-2' : '');
        
        const card = document.createElement('div');
        card.className = `project-card glass hover-3d-tilt fade-up ${delayClass}`;
        card.setAttribute('data-category', proj.Category || 'ml');
        
        let tagsHtml = '';
        if(proj.Tags) {
            const tags = proj.Tags.split(',').map(t => t.trim());
            tagsHtml = tags.map(t => `<span>${t}</span>`).join('');
        }

        let linkHtml = '';
        if(proj.Link) {
            linkHtml = `
                <div class="project-links">
                    <a href="${proj.Link}" target="_blank"><i class="fa-brands fa-github"></i></a>
                </div>
            `;
        }

        const colors = ['glow-cyan', 'glow-purple', 'glow-green', 'glow-orange'];
        const color = colors[index % colors.length];
        const iconClass = proj.Icon || 'fa-folder';

        card.innerHTML = `
            <div class="project-content">
                <div class="project-top">
                    <i class="fa-solid ${iconClass} folder-icon ${color}"></i>
                    ${linkHtml}
                </div>
                <h3>${proj.Title}</h3>
                <p>${proj.Description}</p>
                <div class="tech-tags">${tagsHtml}</div>
            </div>
        `;
        
        VanillaTilt.init(card, {
            max: 12,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            perspective: 1000
        });
        
        fragment.appendChild(card);
    });
    
    projectsGrid.insertBefore(fragment, projectsGrid.firstChild);
    
    setTimeout(() => {
        const newCards = document.querySelectorAll('.project-card.fade-up:not(.scroll-triggered)');
        newCards.forEach(el => {
            el.classList.add('scroll-triggered');
            let delayVal = 0;
            if(el.classList.contains('delay-1')) delayVal = 0.2;
            if(el.classList.contains('delay-2')) delayVal = 0.4;
            
            gsap.fromTo(el, 
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: delayVal,
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });
        ScrollTrigger.refresh();
    }, 100);
};

window.addEventListener('DOMContentLoaded', fetchProjectsFromSheets);
