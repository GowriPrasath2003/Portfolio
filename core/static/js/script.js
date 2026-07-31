/* Gowri Prasath portfolio */

/* ------------------------------------------------------------------ */
/* 1. WebGL shader background (Electric Indigo & Charcoal)            */
/*    Used once now, as the fixed full-page backdrop.                 */
/* ------------------------------------------------------------------ */
function initShaderBackground(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    function syncSize() {
        const w = canvas.clientWidth || 1280;
        const h = canvas.clientHeight || 720;
        if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
        }
    }
    if (typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(syncSize).observe(canvas);
    }
    syncSize();

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return;

    const vs = `attribute vec2 a_position;
varying vec2 v_texCoord;
void main() {
  v_texCoord = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

    const fs = `precision highp float;
varying vec2 v_texCoord;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_scroll;

void main() {
    vec2 uv = v_texCoord;

    // Adjust turbulence/motion speed based on scroll
    float speed = 0.5 + u_scroll * 1.5;
    float motion = sin(uv.x * 3.0 + u_time * speed) * cos(uv.y * 2.0 - u_time * speed * 0.6);
    float pulse = sin(u_time * (0.8 + u_scroll * 0.4)) * 0.1 + 0.9;

    vec3 charcoal = vec3(0.07, 0.07, 0.07);
    vec3 indigo = vec3(0.38, 0.40, 0.94);
    vec3 electricBlue = vec3(0.22, 0.74, 0.97);

    // Mix in more color contrast based on scroll
    vec3 color = mix(charcoal, indigo, motion * (0.2 + u_scroll * 0.1) + 0.1);
    color = mix(color, electricBlue, pow(max(0.0, motion), 3.0) * (0.4 + u_scroll * 0.2) * pulse);

    float noise = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453);
    color += noise * 0.02;

    gl_FragColor = vec4(color, 1.0);
}`;

    function cs(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    window.addEventListener('mousemove', (event) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width && rect.height) {
            const nx = (event.clientX - rect.left) / rect.width;
            const ny = 1.0 - (event.clientY - rect.top) / rect.height;
            mouse.x = nx * canvas.width;
            mouse.y = ny * canvas.height;
        }
    });

    let currentScroll = 0;
    window.addEventListener('scroll', () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        currentScroll = docHeight > 0 ? window.scrollY / docHeight : 0;
    }, { passive: true });

    function render(t) {
        if (typeof ResizeObserver === 'undefined') syncSize();
        gl.viewport(0, 0, canvas.width, canvas.height);
        if (uTime) gl.uniform1f(uTime, t * 0.001);
        if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
        if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
        if (uScroll) gl.uniform1f(uScroll, currentScroll);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        requestAnimationFrame(render);
    }
    render(0);
}

initShaderBackground('shader-canvas-ANIMATION_12');


/* ------------------------------------------------------------------ */
/* 2. Liquid-glass hero scroll interaction                            */
/*    Photo starts centered, slides right as you scroll.              */
/*    "DEVELOPER" text hides. Name/role fade in from left.            */
/* ------------------------------------------------------------------ */
function initHeroScroll() {
    const heroSection = document.getElementById('hero');
    const photo = document.getElementById('hero-photo');
    const text = document.getElementById('hero-text');
    const bgText = document.getElementById('hero-bg-text');
    if (!heroSection || !photo || !text) return;

    function update() {
        const rect = heroSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const scrollDistance = heroSection.offsetHeight - viewportHeight;
        const scrolled = Math.min(Math.max(-rect.top, 0), scrollDistance);
        const progress = scrollDistance > 0 ? scrolled / scrollDistance : 0;

        // 1. Hide "Developer" text first (fade out and scale up)
        if (bgText) {
            const devTextOpacity = Math.max(0, 1 - progress * 3.3); // hides fully by 30% scroll
            bgText.style.opacity = devTextOpacity;
            bgText.style.transform = `scale(${1 + progress * 0.12})`;
        }

        // 2. Slide the full-screen photo container toward the right.
        // Photo is position:absolute inset:0, so we shift using translateX.
        // On mobile shift 25% of screen, on desktop shift 30%.
        const maxPhotoShift = window.innerWidth < 768 ? 20 : 30; // vw units
        photo.style.transform = `translateX(${progress * maxPhotoShift}vw)`;

        // 3. Reveal Name / role on the left after "Developer" text starts hiding (starts at 20% scroll)
        let textProgress = 0;
        if (progress > 0.2) {
            textProgress = Math.min(1, (progress - 0.2) / 0.6);
        }
        text.style.opacity = textProgress;
        const textShift = window.innerWidth < 768 ? -20 : -40;
        text.style.transform = `translateX(${(1 - textProgress) * textShift}px)`;
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
}

initHeroScroll();


/* ------------------------------------------------------------------ */
/* 3. Three.js 3D Laptop Animation                                    */
/* ------------------------------------------------------------------ */
function initLaptopAnimation() {
    const container = document.getElementById('threejs-container-ANIMATION_13');
    if (!container) return;

    // Wait for THREE to load if async
    if (typeof THREE === 'undefined') {
        setTimeout(initLaptopAnimation, 300);
        return;
    }

    const devicePixelRatio = window.devicePixelRatio || 1;
    const width  = container.clientWidth  || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 2.5, 7);
    camera.lookAt(0, 0.5, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(devicePixelRatio);
    renderer.setClearColor(0x000000, 0);   // fully transparent background
    container.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const keyLight = new THREE.PointLight(0x6366f1, 2, 20);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x7bd0ff, 0.8, 15);
    fillLight.position.set(-3, 2, 3);
    scene.add(fillLight);

    /* ── Laptop group ──────────────────────────────────────────── */
    const laptop = new THREE.Group();
    scene.add(laptop);

    // Base
    const base = new THREE.Mesh(
        new THREE.BoxGeometry(4, 0.15, 2.8),
        new THREE.MeshPhongMaterial({ color: 0x1e1e1e, shininess: 80 })
    );
    laptop.add(base);

    // Keyboard surface
    const kb = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.03, 1.8),
        new THREE.MeshPhongMaterial({ color: 0x111111 })
    );
    kb.position.set(0, 0.09, 0.15);
    laptop.add(kb);

    // Trackpad
    const tp = new THREE.Mesh(
        new THREE.BoxGeometry(1, 0.015, 0.65),
        new THREE.MeshPhongMaterial({ color: 0x161616 })
    );
    tp.position.set(0, 0.085, 0.95);
    laptop.add(tp);

    /* ── Screen group — pivots at the rear hinge ───────────────── */
    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, 0.075, -1.4);
    screenGroup.rotation.x = 0;           // START FULLY CLOSED
    laptop.add(screenGroup);

    // Lid outer shell
    const lid = new THREE.Mesh(
        new THREE.BoxGeometry(4, 0.1, 2.8),
        new THREE.MeshPhongMaterial({ color: 0x282828, shininess: 120 })
    );
    lid.position.set(0, 0, 1.4);
    screenGroup.add(lid);

    /* ─── ANIMATED CODE CANVAS — back (outer) face of lid ─────── */
    const codeCanvas = document.createElement('canvas');
    codeCanvas.width  = 1024;
    codeCanvas.height = 700;
    const codeCtx = codeCanvas.getContext('2d');
    const codeTexture = new THREE.CanvasTexture(codeCanvas);

    const snippets = [
        { t: 'class Portfolio(Developer):', c: '#c0c1ff' },
        { t: '    name = "Gowri Prasath"',   c: '#a8c97f' },
        { t: '    stack = ["Django","JS"]',   c: '#a8c97f' },
        { t: '    passion = float("inf")',    c: '#ffb783' },
        { t: '',                              c: '#e5e2e1' },
        { t: 'def build(idea):',              c: '#c0c1ff' },
        { t: '    return simplify(idea)',      c: '#e5e2e1' },
        { t: '',                              c: '#e5e2e1' },
        { t: '# Full Stack Developer',        c: '#464554' },
        { t: 'from django.db import models',  c: '#7bd0ff' },
        { t: 'class Project(models.Model):', c: '#c0c1ff' },
        { t: '    title  = CharField()',      c: '#e5e2e1' },
        { t: '    impact = BooleanField()',   c: '#ffb783' },
        { t: '',                              c: '#e5e2e1' },
        { t: 'SELECT * FROM achievements',   c: '#7bd0ff' },
        { t: '  WHERE quality = TRUE;',       c: '#a8c97f' },
        { t: '',                              c: '#e5e2e1' },
        { t: 'const dev = {',                c: '#c0c1ff' },
        { t: '  focus: "innovation",',        c: '#a8c97f' },
        { t: '  output: "excellence"',        c: '#a8c97f' },
        { t: '};',                            c: '#c0c1ff' },
        { t: '',                              c: '#e5e2e1' },
        { t: 'git commit -m "ship it 🚀"',   c: '#464554' },
        { t: 'npm run build --prod',          c: '#464554' },
        { t: 'python manage.py runserver',    c: '#464554' },
        { t: '',                              c: '#e5e2e1' },
        { t: 'async def deploy():',           c: '#c0c1ff' },
        { t: '    await serve(users)',        c: '#e5e2e1' },
        { t: '    return success()',          c: '#a8c97f' },
    ];

    const LH = 26;   // line height px on 1024×700 canvas
    let codeScrollY = 0;
    const totalCodeH = snippets.length * LH;

    function drawCodeCanvas() {
        // Dark VS Code–like background
        codeCtx.fillStyle = '#0d0d1a';
        codeCtx.fillRect(0, 0, 1024, 700);

        // Activity-bar strip on left
        codeCtx.fillStyle = '#1a1a2e';
        codeCtx.fillRect(0, 0, 48, 700);

        // Minimap strip on right
        codeCtx.fillStyle = '#111120';
        codeCtx.fillRect(976, 0, 48, 700);

        // Scrolling code rows
        codeCtx.font = '16px "Courier New", Courier, monospace';
        for (let i = 0; i < snippets.length * 2; i++) {
            const sn  = snippets[i % snippets.length];
            const rawY = (i * LH) - codeScrollY;
            const y   = ((rawY % totalCodeH) + totalCodeH) % totalCodeH;
            if (y < -LH || y > 700 + LH) continue;

            // Line number
            codeCtx.globalAlpha = 0.35;
            codeCtx.fillStyle   = '#5a5a7a';
            codeCtx.fillText(String((i % snippets.length) + 1).padStart(3, ' '), 54, y + LH - 6);

            // Code text
            codeCtx.globalAlpha = 0.92;
            codeCtx.fillStyle   = sn.c;
            codeCtx.fillText(sn.t, 100, y + LH - 6);
        }
        codeCtx.globalAlpha = 1;

        // Subtle glow overlay
        const grd = codeCtx.createRadialGradient(512, 350, 40, 512, 350, 520);
        grd.addColorStop(0, 'rgba(99,102,241,0.06)');
        grd.addColorStop(1, 'rgba(99,102,241,0)');
        codeCtx.fillStyle = grd;
        codeCtx.fillRect(0, 0, 1024, 700);

        codeTexture.needsUpdate = true;
    }

    // Outer (back) face plane — visible when lid is closed or being opened
    const backFace = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 2.6),
        new THREE.MeshBasicMaterial({ map: codeTexture, side: THREE.FrontSide })
    );
    // In screenGroup local space when rotation.x = 0:
    //   rotation.x = -PI/2 makes the plane face +Y (outward top of closed lid)
    backFace.rotation.x = -Math.PI / 2;
    backFace.position.set(0, 0.06, 1.4);
    screenGroup.add(backFace);

    /* ── Welcome screen — inner (front) face, visible when open ── */
    const welcomeCanvas = document.createElement('canvas');
    welcomeCanvas.width  = 1024;
    welcomeCanvas.height = 700;
    const wCtx = welcomeCanvas.getContext('2d');

    // Background gradient
    const wGrad = wCtx.createLinearGradient(0, 0, 0, 700);
    wGrad.addColorStop(0, '#0d0d1a');
    wGrad.addColorStop(1, '#131325');
    wCtx.fillStyle = wGrad;
    wCtx.fillRect(0, 0, 1024, 700);

    // Glowing border
    wCtx.strokeStyle = 'rgba(123,208,255,0.75)';
    wCtx.lineWidth = 5;
    wCtx.strokeRect(28, 28, 968, 644);

    // Corner brackets
    [[30,30],[994,30],[30,670],[994,670]].forEach(([x,y]) => {
        const dx = x < 512 ? 28 : -28, dy = y < 350 ? 28 : -28;
        wCtx.strokeStyle = '#7bd0ff';
        wCtx.lineWidth = 3;
        wCtx.beginPath();
        wCtx.moveTo(x, y + dy); wCtx.lineTo(x, y); wCtx.lineTo(x + dx, y);
        wCtx.stroke();
    });

    wCtx.textAlign = 'center';

    wCtx.fillStyle = 'rgba(192,193,255,0.9)';
    wCtx.font = 'bold 54px Montserrat, sans-serif';
    wCtx.fillText('Welcome to my', 512, 255);

    wCtx.shadowColor = 'rgba(123,208,255,0.9)';
    wCtx.shadowBlur  = 35;
    wCtx.fillStyle   = '#7bd0ff';
    wCtx.font = 'bold 100px Montserrat, sans-serif';
    wCtx.fillText('Portfolio', 512, 385);
    wCtx.shadowBlur = 0;

    wCtx.fillStyle = 'rgba(229,226,225,0.55)';
    wCtx.font = '26px Montserrat, sans-serif';
    wCtx.fillText('Gowri Prasath  ·  Full Stack Developer', 512, 455);

    wCtx.strokeStyle = 'rgba(192,193,255,0.25)';
    wCtx.lineWidth = 1;
    wCtx.beginPath();
    wCtx.moveTo(200, 480); wCtx.lineTo(824, 480);
    wCtx.stroke();

    const welcomeTexture = new THREE.CanvasTexture(welcomeCanvas);

    // Inner face plane — faces -Y in screenGroup local space (toward user when open)
    const innerFace = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 2.6),
        new THREE.MeshBasicMaterial({ map: welcomeTexture, side: THREE.FrontSide })
    );
    innerFace.rotation.x = Math.PI / 2;   // face -Y in screenGroup space
    innerFace.position.set(0, -0.07, 1.4);
    screenGroup.add(innerFace);

    /* ── Scroll → lid rotation ─────────────────────────────────── */
    // 0   → fully closed  (rotation.x = 0)
    // 1   → fully open    (rotation.x ≈ -1.65 rad ≈ 95°, screen faces camera)
    const OPEN_ANGLE = -1.65;

    function updateLidFromScroll() {
        const section = container.closest('section');
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const vh   = window.innerHeight;

        const raw = (vh - rect.top) / (vh + rect.height - vh);
        // Clamp: open starts at 5% scroll, fully open by 75%
        const t = Math.max(0, Math.min(1, (raw - 0.05) / 0.70));
        screenGroup.rotation.x = OPEN_ANGLE * t;
    }

    window.addEventListener('scroll', updateLidFromScroll, { passive: true });
    updateLidFromScroll();

    /* ── Render loop ───────────────────────────────────────────── */
    function animate() {
        requestAnimationFrame(animate);

        // Advance code scroll
        codeScrollY = (codeScrollY + 0.6) % totalCodeH;
        drawCodeCanvas();

        // Subtle floating idle
        laptop.position.y = Math.sin(Date.now() * 0.0009) * 0.08;
        laptop.rotation.y = Math.sin(Date.now() * 0.0004) * 0.04;

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        const w = container.clientWidth  || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });
}

initLaptopAnimation();






/* ------------------------------------------------------------------ */
/* 4. Sticky Laptop Welcome Text reveal trigger                       */
/* ------------------------------------------------------------------ */
function initStickyLaptopText() {
    const welcomeText = document.getElementById('welcome-text');
    if (!welcomeText) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                welcomeText.classList.remove('opacity-0', 'translate-y-10');
                welcomeText.classList.add('opacity-100', 'translate-y-0');
            }
        });
    }, { threshold: 0.5 });

    observer.observe(welcomeText);

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        const experienceSection = document.getElementById('experience');
        if (experienceSection) {
            const sectionTop = experienceSection.offsetTop;
            const sectionHeight = experienceSection.offsetHeight;
            
            if (scrollPos > sectionTop + sectionHeight * 0.2 && scrollPos < sectionTop + sectionHeight) {
                welcomeText.classList.add('opacity-100', 'translate-y-0');
                welcomeText.classList.remove('opacity-0', 'translate-y-10');
            } else {
                welcomeText.classList.remove('opacity-100', 'translate-y-0');
                welcomeText.classList.add('opacity-0', 'translate-y-10');
            }
        }
    }, { passive: true });
}

initStickyLaptopText();


/* ------------------------------------------------------------------ */
/* 5. Page-level interactions: button micro-fx                        */
/* ------------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('button, a').forEach(el => {
        el.addEventListener('mousedown', () => el.style.transform = 'scale(0.95)');
        el.addEventListener('mouseup', () => el.style.transform = 'scale(1)');
        el.addEventListener('mouseleave', () => el.style.transform = 'scale(1)');
    });
});


/* ------------------------------------------------------------------ */
/* 6. VS Code style animated coding background for laptop section     */
/* ------------------------------------------------------------------ */
function initVsCodeBackground() {
    const canvas = document.getElementById('vscode-bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    function resize() {
        // Use window dimensions — the canvas is position:absolute inset:0 so it matches the sticky container
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    // Call immediately and after layout settles
    resize();
    setTimeout(resize, 100);
    window.addEventListener('resize', resize);


    // Code lines pool — VS Code style with syntax highlighting colors
    const codeSnippets = [
        { text: 'def transform_idea(concept):', color: '#c0c1ff' },
        { text: '    return elegant_solution(concept)', color: '#e5e2e1' },
        { text: 'class Portfolio:', color: '#7bd0ff' },
        { text: '    quality = True', color: '#ffb783' },
        { text: '    innovation = True', color: '#ffb783' },
        { text: 'from django.db import models', color: '#c0c1ff' },
        { text: '# Full Stack Developer', color: '#464554' },
        { text: 'def build_future(skills):', color: '#c0c1ff' },
        { text: '    impact = "Real World"', color: '#a8c97f' },
        { text: 'SELECT * FROM projects', color: '#7bd0ff' },
        { text: '    WHERE quality = 1;', color: '#e5e2e1' },
        { text: 'git commit -m "innovation"', color: '#464554' },
        { text: 'const developer = {', color: '#c0c1ff' },
        { text: '  name: "Gowri Prasath",', color: '#a8c97f' },
        { text: '  stack: ["Django", "JS"],', color: '#a8c97f' },
        { text: '  passion: Infinity', color: '#ffb783' },
        { text: '};', color: '#c0c1ff' },
        { text: 'async function deploy() {', color: '#7bd0ff' },
        { text: '  await serve(users);', color: '#e5e2e1' },
        { text: '}', color: '#c0c1ff' },
        { text: 'pip install excellence', color: '#464554' },
        { text: 'npm run build --prod', color: '#464554' },
        { text: 'return HttpResponse(200)', color: '#c0c1ff' },
        { text: '# coding: utf-8', color: '#464554' },
        { text: 'if idea.is_complex():', color: '#7bd0ff' },
        { text: '    simplify(idea)', color: '#e5e2e1' },
    ];

    // Create falling columns of code lines
    const FONT_SIZE = 13;
    const LINE_HEIGHT = 22;
    const COL_WIDTH = 340;

    let columns = [];

    function initColumns() {
        columns = [];
        const numCols = Math.ceil(canvas.width / COL_WIDTH) + 1;
        for (let i = 0; i < numCols; i++) {
            columns.push({
                x: i * COL_WIDTH + Math.random() * 60,
                y: -Math.random() * canvas.height,
                speed: 0.4 + Math.random() * 0.5,
                lines: buildColumn(),
                alpha: 0.12 + Math.random() * 0.18,
            });
        }
    }

    function buildColumn() {
        const out = [];
        const count = 18 + Math.floor(Math.random() * 10);
        for (let i = 0; i < count; i++) {
            out.push(codeSnippets[Math.floor(Math.random() * codeSnippets.length)]);
        }
        return out;
    }

    initColumns();
    window.addEventListener('resize', initColumns);

    // Line number gutter colors
    const gutterColor = 'rgba(70, 69, 84, 0.5)';

    function draw() {
        // Clear with semi-transparent dark fill for trail effect
        ctx.fillStyle = 'rgba(13, 13, 26, 0.18)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${FONT_SIZE}px "Cascadia Code", "Fira Code", monospace`;

        columns.forEach(col => {
            col.y += col.speed;

            // Reset column when fully off the bottom
            const totalHeight = col.lines.length * LINE_HEIGHT;
            if (col.y > canvas.height + totalHeight) {
                col.y = -totalHeight - Math.random() * 200;
                col.lines = buildColumn();
                col.alpha = 0.10 + Math.random() * 0.18;
                col.speed = 0.35 + Math.random() * 0.5;
            }

            col.lines.forEach((line, idx) => {
                const lineY = col.y + idx * LINE_HEIGHT;
                if (lineY < -LINE_HEIGHT || lineY > canvas.height + LINE_HEIGHT) return;

                // Line number gutter
                ctx.globalAlpha = col.alpha * 0.5;
                ctx.fillStyle = gutterColor;
                ctx.fillText(String(idx + 1).padStart(2, ' '), col.x, lineY);

                // Code text
                ctx.globalAlpha = col.alpha;
                ctx.fillStyle = line.color;
                ctx.fillText(line.text, col.x + 28, lineY);
            });
        });

        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }

    draw();
}

initVsCodeBackground();

/* ------------------------------------------------------------------ */
/* 7. Skill Tab switching handler                                     */
/* ------------------------------------------------------------------ */
function switchSkillTab(cat) {
    const tabs = document.querySelectorAll('.skill-tab-btn');
    const panels = document.querySelectorAll('.skill-panel');

    tabs.forEach(tab => {
        const badge = tab.querySelector('.badge-count');
        if (tab.id === `tab-btn-${cat}`) {
            tab.className = 'skill-tab-btn active px-6 py-3.5 rounded-xl font-bold text-body-md flex items-center gap-2.5 transition-all duration-300 bg-primary text-on-primary shadow-[0_0_25px_rgba(192,193,255,0.4)] scale-105';
            if (badge) badge.className = 'badge-count px-2.5 py-0.5 bg-black/25 text-white rounded-full text-xs font-bold';
        } else {
            tab.className = 'skill-tab-btn px-6 py-3.5 rounded-xl font-bold text-body-md flex items-center gap-2.5 transition-all duration-300 text-on-surface-variant hover:text-white hover:bg-white/5';
            if (badge) badge.className = 'badge-count px-2.5 py-0.5 bg-white/10 text-on-surface-variant rounded-full text-xs font-semibold';
        }
    });

    panels.forEach(panel => {
        if (panel.id === `panel-${cat}`) {
            panel.classList.remove('hidden');
            panel.classList.add('block', 'active-panel');
        } else {
            panel.classList.add('hidden');
            panel.classList.remove('block', 'active-panel');
        }
    });
}
