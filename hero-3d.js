import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

/* ==========================================
   AR AUTOMATION SYSTEMS
   THREE.JS HERO SCENE
========================================== */

const canvas = document.getElementById("ar-hero-canvas");
const hero = document.querySelector(".ar-intro-hero");

if (canvas && hero) {

    const isMobile = window.matchMedia(
        "(max-width: 700px)"
    ).matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* SCENE */

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        hero.clientWidth / hero.clientHeight,
        0.1,
        100
    );

    camera.position.set(0, 0, 12);


    /* RENDERER */

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: "low-power"
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.8)
    );

    renderer.setSize(
        hero.clientWidth,
        hero.clientHeight
    );

    renderer.setClearColor(0x000000, 0);


    /* MAIN 3D OBJECT GROUP */

    const coreGroup = new THREE.Group();

    scene.add(coreGroup);


    /* CENTRAL ENERGY SPHERE */

    const sphereGeometry = new THREE.IcosahedronGeometry(
        2.05,
        3
    );

    const sphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x2bd58a,
        wireframe: true,
        transparent: true,
        opacity: 0.30
    });

    const sphere = new THREE.Mesh(
        sphereGeometry,
        sphereMaterial
    );

    coreGroup.add(sphere);


    /* INNER GLOW SPHERE */

    const innerGeometry = new THREE.SphereGeometry(
        1.35,
        32,
        32
    );

    const innerMaterial = new THREE.MeshBasicMaterial({
        color: 0x1c7952,
        transparent: true,
        opacity: 0.055
    });

    const innerSphere = new THREE.Mesh(
        innerGeometry,
        innerMaterial
    );

    coreGroup.add(innerSphere);


    /* ORBITAL RINGS */

    const ringMaterials = [
        new THREE.MeshBasicMaterial({
            color: 0xd9b873,
            transparent: true,
            opacity: 0.65
        }),

        new THREE.MeshBasicMaterial({
            color: 0x25c987,
            transparent: true,
            opacity: 0.55
        }),

        new THREE.MeshBasicMaterial({
            color: 0xe8d19a,
            transparent: true,
            opacity: 0.30
        })
    ];

    const rings = [];

    const ringSettings = [
        {
            radius: 2.7,
            tube: 0.012,
            rotation: [0.8, 0.2, 0.1]
        },
        {
            radius: 3.05,
            tube: 0.009,
            rotation: [1.2, 0.8, 0.3]
        },
        {
            radius: 3.35,
            tube: 0.008,
            rotation: [0.3, 1.1, 0.8]
        }
    ];

    ringSettings.forEach(function (settings, index) {

        const geometry = new THREE.TorusGeometry(
            settings.radius,
            settings.tube,
            8,
            180
        );

        const ring = new THREE.Mesh(
            geometry,
            ringMaterials[index]
        );

        ring.rotation.set(
            settings.rotation[0],
            settings.rotation[1],
            settings.rotation[2]
        );

        coreGroup.add(ring);

        rings.push(ring);

    });


    /* ORBITING ENERGY NODES */

    const nodes = [];

    const nodeGeometry = new THREE.SphereGeometry(
        0.055,
        12,
        12
    );

    const nodeMaterial = new THREE.MeshBasicMaterial({
        color: 0xf0d394
    });

    for (let i = 0; i < 12; i++) {

        const node = new THREE.Mesh(
            nodeGeometry,
            nodeMaterial
        );

        const angle = (i / 12) * Math.PI * 2;

        node.userData = {
            angle: angle,
            radius: 2.7 + (i % 3) * 0.22,
            speed: 0.15 + (i % 4) * 0.025,
            height: Math.sin(angle) * 0.8
        };

        coreGroup.add(node);

        nodes.push(node);

    }


    /* FLOATING PARTICLES */

    const particleCount = isMobile ? 450 : 1100;

    const particlePositions = new Float32Array(
        particleCount * 3
    );

    const particleColors = new Float32Array(
        particleCount * 3
    );

    for (let i = 0; i < particleCount; i++) {

        const index = i * 3;

        particlePositions[index] =
            (Math.random() - 0.5) * 15;

        particlePositions[index + 1] =
            (Math.random() - 0.5) * 10;

        particlePositions[index + 2] =
            (Math.random() - 0.5) * 8;

        const isGold = Math.random() > 0.55;

        particleColors[index] =
            isGold ? 0.85 : 0.12;

        particleColors[index + 1] =
            isGold ? 0.68 : 0.85;

        particleColors[index + 2] =
            isGold ? 0.35 : 0.52;

    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(particlePositions, 3)
    );

    particleGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(particleColors, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
        size: isMobile ? 0.025 : 0.035,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        sizeAttenuation: true
    });

    const particles = new THREE.Points(
        particleGeometry,
        particleMaterial
    );

    scene.add(particles);


    /* MOUSE / TOUCH RESPONSE */

    let targetX = 0;
    let targetY = 0;

    let pointerX = 0;
    let pointerY = 0;

    function handlePointer(event) {

        const rect = hero.getBoundingClientRect();

        pointerX =
            ((event.clientX - rect.left) / rect.width) * 2 - 1;

        pointerY =
            -((event.clientY - rect.top) / rect.height) * 2 + 1;

    }

    if (!isMobile) {

        hero.addEventListener(
            "pointermove",
            handlePointer,
            { passive: true }
        );

        hero.addEventListener("pointerleave", function () {

            pointerX = 0;
            pointerY = 0;

        });

    }


    /* RESPONSIVE RESIZE */

    function resizeScene() {

        const width = hero.clientWidth;
        const height = hero.clientHeight;

        camera.aspect = width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(width, height);

    }

    const resizeObserver = new ResizeObserver(resizeScene);

    resizeObserver.observe(hero);


    /* ANIMATION LOOP */

    const clock = new THREE.Clock();

    let animationFrame;

    function animate() {

        animationFrame = requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        if (!reducedMotion) {

            /* CENTRAL SPHERE */

            sphere.rotation.x = elapsed * 0.12;
            sphere.rotation.y = elapsed * 0.17;

            innerSphere.rotation.y = -elapsed * 0.08;


            /* ORBITAL MOVEMENT */

            rings[0].rotation.z = elapsed * 0.10;
            rings[1].rotation.x += 0.0008;
            rings[2].rotation.y += 0.001;


            /* FLOATING NODES */

            nodes.forEach(function (node) {

                const data = node.userData;

                const angle =
                    data.angle + elapsed * data.speed;

                node.position.x =
                    Math.cos(angle) * data.radius;

                node.position.z =
                    Math.sin(angle) * data.radius;

                node.position.y =
                    Math.sin(angle * 2) * 0.75;

            });


            /* PARTICLE ENVIRONMENT */

            particles.rotation.y = elapsed * 0.012;
            particles.rotation.x = Math.sin(elapsed * 0.1) * 0.025;


            /* POINTER PARALLAX */

            targetX += (pointerY * 0.18 - targetX) * 0.025;
            targetY += (pointerX * 0.22 - targetY) * 0.025;

            coreGroup.rotation.x = targetX;
            coreGroup.rotation.y +=
                (targetY - coreGroup.rotation.y) * 0.025;

        }

        renderer.render(scene, camera);

    }

    animate();


    /* CLEANUP */

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            cancelAnimationFrame(animationFrame);

        } else {

            animate();

        }

    });

    console.log("AR 3D hero environment initialized.");

          }
