// ==========================================
// THE LAST SIGNAL - CINEMATIC EXPERIENCE
// MIDNIGHT BLUE & GOLD EDITION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // ======================================
    // 1. LUCIDE ICONS
    // ======================================

    if (window.lucide) {
        lucide.createIcons();
    }

    // ======================================
    // 2. CINEMATIC BOOT SCREEN
    // ======================================

    const bootScreen = document.getElementById("boot-screen");
    const progressBar = document.getElementById("boot-progress-bar");
    const percentage = document.getElementById("boot-percentage");
    const bootStatus = document.getElementById("boot-status");

    let bootPlayed = false;

    try {
        bootPlayed = sessionStorage.getItem("nexusBoot") === "true";
    } catch (error) {}

    if (bootScreen && !bootPlayed && !reducedMotion) {

        bootScreen.hidden = false;

        let progress = 0;

        const bootInterval = setInterval(() => {

            progress += Math.floor(Math.random() * 8) + 3;

            progress = Math.min(progress, 100);

            progressBar.style.width = progress + "%";
            percentage.textContent = progress + "%";

            if (progress < 30) {
                bootStatus.textContent = "INITIALIZING SYSTEM...";
            } else if (progress < 60) {
                bootStatus.textContent = "VERIFYING SECURITY...";
            } else if (progress < 90) {
                bootStatus.textContent = "DECRYPTING TRANSMISSION...";
            } else {
                bootStatus.textContent = "ACCESS GRANTED";
            }

            if (progress === 100) {

                clearInterval(bootInterval);

                setTimeout(() => {

                    bootScreen.hidden = true;

                    try {
                        sessionStorage.setItem("nexusBoot", "true");
                    } catch (error) {}

                    animateEntrance();

                }, 500);
            }

        }, 90);

    } else {

        animateEntrance();

    }

    // ======================================
    // 3. CINEMATIC ENTRANCE
    // ======================================

    function animateEntrance() {

        if (!window.gsap || reducedMotion) return;

        gsap.from(".hero-content > *", {
            opacity: 0,
            y: 25,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out"
        });

        gsap.from(".radar-container", {
            opacity: 0,
            scale: 0.85,
            duration: 1.4,
            ease: "power3.out"
        });

    }

    // ======================================
    // 4. INTERACTIVE 3D SIGNAL ORB
    // ======================================

    const orbContainer = document.getElementById("signal-orb");
    const radarFallback = document.getElementById("radar-fallback");

    if (window.THREE && orbContainer) {

        try {

            const scene = new THREE.Scene();

            const camera = new THREE.PerspectiveCamera(
                45, 1, 0.1, 100
            );

            camera.position.z = 7;

            const renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 2)
            );

            renderer.setClearColor(0x000000, 0);

            const orb = new THREE.Group();

            scene.add(orb);

            // Main holographic sphere

            const sphereGeometry = new THREE.IcosahedronGeometry(
                1.65, 3
            );

            const sphereMaterial = new THREE.MeshBasicMaterial({
                color: 0x57c7ff,
                wireframe: true,
                transparent: true,
                opacity: 0.16
            });

            const sphere = new THREE.Mesh(
                sphereGeometry,
                sphereMaterial
            );

            orb.add(sphere);

            // Inner sphere

            const innerSphere = new THREE.Mesh(

                new THREE.IcosahedronGeometry(1.15, 2),

                new THREE.MeshBasicMaterial({
                    color: 0x91c9f7,
                    wireframe: true,
                    transparent: true,
                    opacity: 0.22
                })

            );

            orb.add(innerSphere);

            // Premium golden core

            const core = new THREE.Mesh(

                new THREE.IcosahedronGeometry(0.48, 1),

                new THREE.MeshBasicMaterial({
                    color: 0xd9ab65,
                    wireframe: true
                })

            );

            orb.add(core);

            // Sphere particles

            const particleCount = 1600;
            const positions = [];

            for (let i = 0; i < particleCount; i++) {

                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);

                const radius = 1.65 + Math.random() * 0.12;

                positions.push(
                    radius * Math.sin(phi) * Math.cos(theta),
                    radius * Math.sin(phi) * Math.sin(theta),
                    radius * Math.cos(phi)
                );

            }

            const particleGeometry = new THREE.BufferGeometry();

            particleGeometry.setAttribute(
                "position",
                new THREE.Float32BufferAttribute(positions, 3)
            );

            const particleMaterial = new THREE.PointsMaterial({
                color: 0xb8e4ff,
                size: 0.022,
                transparent: true,
                opacity: 0.9,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });

            const particles = new THREE.Points(
                particleGeometry,
                particleMaterial
            );

            orb.add(particles);

            // Orbital rings

            const rings = [];

            for (let i = 0; i < 3; i++) {

                const ring = new THREE.Mesh(

                    new THREE.TorusGeometry(
                        1.95 + i * 0.13,
                        0.009,
                        8,
                        120
                    ),

                    new THREE.MeshBasicMaterial({
                        color: i === 1 ? 0x91c9f7 : 0x57c7ff,
                        transparent: true,
                        opacity: 0.65
                    })

                );

                ring.rotation.x = Math.PI / 3 + i * 0.8;
                ring.rotation.y = i * 0.9;

                rings.push(ring);

                orb.add(ring);

            }

            orbContainer.appendChild(renderer.domElement);

            orbContainer.hidden = false;

            if (radarFallback) {
                radarFallback.hidden = true;
            }

            function resizeOrb() {

                const size = orbContainer.clientWidth || 350;

                renderer.setSize(size, size, false);

                camera.aspect = 1;
                camera.updateProjectionMatrix();

                renderer.render(scene, camera);

            }

            resizeOrb();

            window.addEventListener("resize", resizeOrb);

            // Mouse interaction

            let mouseX = 0;
            let mouseY = 0;

            window.addEventListener("pointermove", (event) => {

                mouseX = (
                    event.clientX / window.innerWidth - 0.5
                ) * 0.7;

                mouseY = (
                    event.clientY / window.innerHeight - 0.5
                ) * 0.7;

            });

            const clock = new THREE.Clock();

            function animateOrb() {

                requestAnimationFrame(animateOrb);

                if (document.hidden) return;

                const time = clock.getElapsedTime();

                sphere.rotation.y = time * 0.12;

                particles.rotation.y = time * 0.10;

                innerSphere.rotation.x = time * 0.18;
                innerSphere.rotation.y = time * 0.22;

                core.rotation.y = time * 0.6;

                core.scale.setScalar(
                    1 + Math.sin(time * 2) * 0.08
                );

                rings.forEach((ring, index) => {

                    ring.rotation.z += 0.003 * (index + 1);

                });

                orb.rotation.x += (
                    mouseY - orb.rotation.x
                ) * 0.035;

                orb.rotation.y += (
                    mouseX - orb.rotation.y
                ) * 0.035;

                orb.position.y = Math.sin(time * 1.2) * 0.07;

                renderer.render(scene, camera);

            }

            if (!reducedMotion) {
                animateOrb();
            }

            renderer.domElement.addEventListener(
                "webglcontextlost",
                () => {

                    orbContainer.hidden = true;

                    if (radarFallback) {
                        radarFallback.hidden = false;
                    }

                }
            );

        } catch (error) {

            console.warn("3D orb unavailable:", error);

            orbContainer.hidden = true;

            if (radarFallback) {
                radarFallback.hidden = false;
            }

        }

    }

    // ======================================
    // 5. FLOATING BACKGROUND PARTICLES
    // ======================================

    const canvas = document.getElementById("particle-canvas");

    if (canvas && !reducedMotion) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let dots = [];

            function resizeCanvas() {

                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                dots = [];

                const count = window.innerWidth < 768 ? 35 : 85;

                for (let i = 0; i < count; i++) {

                    dots.push({

                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,

                        size: Math.random() * 1.8 + 0.4,

                        speedX: (Math.random() - 0.5) * 0.35,
                        speedY: (Math.random() - 0.5) * 0.35,

                        opacity: Math.random() * 0.5 + 0.1

                    });

                }

            }

            resizeCanvas();

            window.addEventListener("resize", resizeCanvas);

            function animateParticles() {

                requestAnimationFrame(animateParticles);

                if (document.hidden) return;

                ctx.clearRect(
                    0, 0, canvas.width, canvas.height
                );

                dots.forEach(dot => {

                    dot.x += dot.speedX;
                    dot.y += dot.speedY;

                    if (dot.x < 0) dot.x = canvas.width;
                    if (dot.x > canvas.width) dot.x = 0;

                    if (dot.y < 0) dot.y = canvas.height;
                    if (dot.y > canvas.height) dot.y = 0;

                    ctx.beginPath();

                    ctx.arc(
                        dot.x,
                        dot.y,
                        dot.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(87,199,255,${dot.opacity})`;

                    ctx.fill();

                });

            }

            animateParticles();

        }

    }

    // ======================================
    // 6. MOUSE FOLLOWING GLOW
    // ======================================

    const mouseGlow = document.getElementById("mouse-glow");

    const desktopPointer = window.matchMedia(
        "(pointer: fine)"
    ).matches;

    if (mouseGlow && desktopPointer && !reducedMotion) {

        window.addEventListener("pointermove", (event) => {

            mouseGlow.style.left = event.clientX + "px";
            mouseGlow.style.top = event.clientY + "px";
            mouseGlow.style.opacity = "1";

        });

        document.documentElement.addEventListener(
            "pointerleave",
            () => {
                mouseGlow.style.opacity = "0";
            }
        );

    }

    // ======================================
    // 7. INTERACTIVE MISSION CARDS
    // ======================================

    if (desktopPointer && !reducedMotion) {

        document.querySelectorAll(".tilt-card").forEach(card => {

            card.addEventListener("pointermove", (event) => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX = (
                    y / rect.height - 0.5
                ) * -12;

                const rotateY = (
                    x / rect.width - 0.5
                ) * 12;

                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;

            });

            card.addEventListener("pointerleave", () => {

                card.style.transform = "";

            });

        });

    }

    // ======================================
    // 8. MAGNETIC BUTTON
    // ======================================

    if (desktopPointer && !reducedMotion) {

        document.querySelectorAll(".magnetic-button")
            .forEach(button => {

                button.addEventListener("pointermove", (event) => {

                    const rect = button.getBoundingClientRect();

                    const x = event.clientX
                        - rect.left - rect.width / 2;

                    const y = event.clientY
                        - rect.top - rect.height / 2;

                    button.style.transform =
                        `translate(${x * 0.12}px, ${y * 0.18}px)`;

                });

                button.addEventListener("pointerleave", () => {

                    button.style.transform = "";

                });

            });

    }

    // ======================================
    // 9. LIVE SYSTEM CLOCK
    // ======================================

    const systemClock = document.getElementById("system-clock");

    function updateClock() {

        if (!systemClock) return;

        const now = new Date();

        systemClock.textContent =
            "SYSTEM TIME // " +
            now.toLocaleTimeString("en-GB", {
                hour12: false
            });

    }

    updateClock();

    setInterval(updateClock, 1000);

});