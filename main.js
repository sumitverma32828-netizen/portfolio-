/**
 * THE SINGULARITY // NEURAL_ENGINE_v4.2
 * Architect: Sumit Verma
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 0. NEURAL PRELOADER LOGIC
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            // Allow GSAP animations to start after preloader
            initGSAPAnimations();
        }, 2600);
    }

    // 1. NEURAL CORE (THREE.JS)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('neural-canvas'), alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);
    for(let i=0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({ size: 0.005, color: '#00f2ff', transparent: true, opacity: 0.8 });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    camera.position.z = 3;

    function animate() {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.0005;
        
        const time = Date.now() * 0.001;
        const load = Math.round(10 + Math.abs(Math.sin(time)) * 15);
        const loadEl = document.getElementById('load-val');
        if(loadEl) loadEl.innerText = load;

        // HUD ANIMATIONS
        const cpu = document.getElementById('cpu-val');
        const mem = document.getElementById('mem-val');
        const ping = document.getElementById('ping-val');
        if(cpu) cpu.innerText = Math.round(30 + Math.abs(Math.sin(time * 2)) * 20);
        if(mem) mem.innerText = (8 + Math.abs(Math.cos(time)) * 0.5).toFixed(1);
        if(ping) ping.innerText = Math.round(10 + Math.random() * 5);

        renderer.render(scene, camera);
    }
    animate();

    // 2. BACKEND INTEGRATION: PROJECTS
    const projectGrid = document.getElementById('dynamic-projects');
    
    async function fetchProjects() {
        try {
            const response = await fetch('fetch_data.php');
            const result = await response.json();
            if(result.status === 'success') {
                renderProjects(result.data.projects);
            }
        } catch(err) {
            console.error("NEURAL_SYNC_ERROR: ", err);
        }
    }

    function renderProjects(projects) {
        if(!projectGrid) return;
        projectGrid.innerHTML = projects.map(p => `
            <div class="neural-node" data-gsap="fade-up">
                <div class="micro-tag">${p.category}</div>
                <h3 class="obj-title">${p.title}</h3>
                <p>${p.description}</p>
                <div class="skill-meta-grid" style="margin-top: 2rem; border: none; padding: 0;">
                   <div style="font-family: 'JetBrains Mono'; font-size: 0.6rem; color: #00f2ff; letter-spacing: 0.2em;">${p.tags}</div>
                </div>
            </div>
        `).join('');
    }
    fetchProjects();

    // 3. BACKEND INTEGRATION: CONTACT
    const contactForm = document.getElementById('relay-form');
    const statusMsg = document.getElementById('relay-status');
    const modal = document.getElementById('relay-modal');

    if(contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            statusMsg.innerText = "TRANSMITTING_SIGNAL...";
            statusMsg.style.color = "#00f2ff";

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('submit_contact.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const result = await response.json();
                
                if(result.status === 'success') {
                    statusMsg.innerText = "SIGNAL_RELAY_SUCCESSFUL";
                    statusMsg.style.color = "#00f2ff";
                    contactForm.reset();
                    setTimeout(() => { modal.classList.remove('active'); }, 2000);
                } else {
                    statusMsg.innerText = "RELAY_ERROR: " + result.message;
                    statusMsg.style.color = "#ff3b30";
                }
            } catch(err) {
                statusMsg.innerText = "SYSTEM_FAULT_DETECTED";
                statusMsg.style.color = "#ff3b30";
            }
        });
    }

    // 4. UI INTERACTIVE LOGIC
    document.getElementById('open-relay')?.addEventListener('click', () => {
        modal.classList.add('active');
    });

    document.getElementById('close-relay')?.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // 5. LENIS SMOOTH SCROLL
    const lenis = new Lenis();
    function scrollAnimate(time) {
        lenis.raf(time);
        requestAnimationFrame(scrollAnimate);
    }
    requestAnimationFrame(scrollAnimate);

    // 6. SCROLL SPY & GSAP
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.neural-section');

    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-target') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            lenis.scrollTo(target);
        });
    });

});
