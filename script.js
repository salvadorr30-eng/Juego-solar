/**
 * Solar System Explorer - Core Engine
 * Mobile-first design
 */

const STATES = {
    MENU: 'MENU',
    EXPLORE: 'EXPLORE',
    QUIZ: 'QUIZ',
    LEARN: 'LEARN',
    SURVIVAL: 'SURVIVAL',
    GAME_OVER: 'GAME_OVER'
};

const PLANET_DATA = [
    {
        name: "Sol", color: "#FFD700", radius: 40, distance: 0, speed: 0,
        facts: ["Es una estrella enana amarilla.", "Tiene el 99.8% de toda la masa del sistema.", "¡Caben 1.3 millones de Tierras dentro!"],
        miniQuiz: { q: "¿El Sol es un...", opts: ["Planeta", "Estrella", "Asteroide"], correct: 1 }
    },
    {
        name: "Mercurio", color: "#A5A5A5", radius: 8, distance: 70, speed: 0.02,
        facts: ["Es el planeta más pequeño.", "Un año dura solo 88 días.", "No tiene lunas ni atmósfera."],
        miniQuiz: { q: "¿Tiene lunas Mercurio?", opts: ["Sí, 2", "No", "Sí, 1"], correct: 1 }
    },
    {
        name: "Venus", color: "#E3BB76", radius: 12, distance: 110, speed: 0.015,
        facts: ["Es el planeta más caliente (460°C).", "Gira en dirección contraria a la Tierra.", "Sus nubes son de ácido sulfúrico."],
        miniQuiz: { q: "¿Por qué es tan caliente?", opts: ["Está cerca", "Efecto invernadero", "Tiene fuego"], correct: 1 }
    },
    {
        name: "Tierra", color: "#4facfe", radius: 13, distance: 160, speed: 0.01,
        facts: ["Es el único con vida conocida.", "Tiene 1 luna llamada 'Luna'.", "El 70% de su superficie es agua."],
        miniQuiz: { q: "¿Cuántas lunas tiene?", opts: ["0", "1", "2"], correct: 1 }
    },
    {
        name: "Marte", color: "#FF6B6B", radius: 10, distance: 210, speed: 0.008,
        facts: ["Es rojo por el óxido de hierro.", "Tiene el volcán más grande (Olympus Mons).", "Tiene 2 lunas: Fobos y Deimos."],
        miniQuiz: { q: "¿Cómo se llama su volcán?", opts: ["Etna", "Vesubio", "Olympus Mons"], correct: 2 }
    },
    {
        name: "Jupiter", color: "#E0AE6F", radius: 30, distance: 300, speed: 0.005,
        facts: ["Es el planeta más grande.", "Es una bola gigante de gas.", "La Gran Mancha Roja es una tormenta."],
        miniQuiz: { q: "¿De qué está hecho?", opts: ["Roca", "Gas", "Hielo"], correct: 1 }
    },
    {
        name: "Saturno", color: "#F4D03F", radius: 25, distance: 400, speed: 0.004,
        facts: ["Tiene anillos espectaculares de hielo.", "Es muy ligero, flotaría en agua.", "Tiene 146 lunas confirmadas."],
        miniQuiz: { q: "¿De qué son sus anillos?", opts: ["Polvo", "Hielo y roca", "Gas"], correct: 1 }
    },
    {
        name: "Urano", color: "#54E0FD", radius: 20, distance: 480, speed: 0.003,
        facts: ["Gira de lado (inclinado 98°).", "Es de color azul verdoso por el metano.", "Es el más frío del sistema."],
        miniQuiz: { q: "¿Cómo gira Urano?", opts: ["Vertical", "De lado", "No gira"], correct: 1 }
    },
    {
        name: "Neptuno", color: "#2E86C1", radius: 19, distance: 550, speed: 0.002,
        facts: ["Tiene los vientos más fuertes.", "Está muy, muy lejos del Sol.", "Es un gigante de hielo."],
        miniQuiz: { q: "¿De qué color es?", opts: ["Rojo", "Azul intenso", "Verde"], correct: 1 }
    },
    {
        name: "Plutón", color: "#D3D3D3", radius: 6, distance: 650, speed: 0.001,
        facts: ["Ahora es un 'planeta enano'.", "Su órbita es muy inclinada.", "Tiene una luna grande llamada Caronte."],
        miniQuiz: { q: "¿Qué es Plutón?", opts: ["Planeta", "Planeta Enano", "Asteroide"], correct: 1 }
    }
];

const MISSIONS_DATA = [
    { text: "¡Visita el Planeta Rojo!", type: 'visit', target: 'Marte' },
    { text: "¡Encuentra el planeta con anillos!", type: 'visit', target: 'Saturno' },
    { text: "¡Toca al gigante Júpiter!", type: 'visit', target: 'Jupiter' },
    { text: "¡Busca el planeta más frío!", type: 'visit', target: 'Urano' },
    { text: "¡Ve al centro del sistema!", type: 'visit', target: 'Sol' },
    { text: "¡Encuentra el planeta azul!", type: 'visit', target: 'Neptuno' }
];

const QUIZ_DATA = [
    { q: "¿Cuántos planetas principales hay?", opts: ["7", "8", "9"], correct: 1 },
    { q: "¿Cuál es el planeta más cercano al Sol?", opts: ["Venus", "Mercurio", "Tierra"], correct: 1 },
    { q: "¿Qué planeta tiene anillos visibles?", opts: ["Júpiter", "Saturno", "Urano"], correct: 1 },
    { q: "¿Cuál es el planeta más grande?", opts: ["Saturno", "Júpiter", "Neptuno"], correct: 1 },
    { q: "¿Qué planeta gira de lado?", opts: ["Urano", "Saturno", "Tierra"], correct: 0 },
    { q: "¿Cuál es el planeta más caliente?", opts: ["Mercurio", "Venus", "Marte"], correct: 1 },
    { q: "¿El Sol es un...", opts: ["Planeta", "Estrella", "Cometa"], correct: 1 },
    { q: "¿Cuántas lunas tiene la Tierra?", opts: ["0", "1", "2"], correct: 1 },
    { q: "¿Cuál es el 'Planeta Rojo'?", opts: ["Venus", "Marte", "Júpiter"], correct: 1 },
    { q: "¿Dónde están los vientos más rápidos?", opts: ["Júpiter", "Neptuno", "Urano"], correct: 1 },
    { q: "¿Qué planeta no tiene lunas?", opts: ["Marte", "Mercurio", "Urano"], correct: 1 },
    { q: "¿El planeta más lejano del Sol?", opts: ["Urano", "Neptuno", "Júpiter"], correct: 1 },
    { q: "¿De qué está hecho principalmente el Sol?", opts: ["Roca", "Gas (Hidrógeno)", "Fuego"], correct: 1 },
    { q: "¿La Gran Mancha Roja es...", opts: ["Un volcán", "Una tormenta", "Un cráter"], correct: 1 },
    { q: "¿Cuál es más pequeño?", opts: ["Tierra", "Mercurio", "Marte"], correct: 1 }
];


class AudioController {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.enabled = true;
    }

    play(type) {
        if (!this.enabled) return;

        // Resume if suspended (browser auto-play policy)
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        const now = this.ctx.currentTime;

        if (type === 'tap') {
            osc.index = 0; // Sine (default)
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
        } else if (type === 'success') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(500, now);
            osc.frequency.linearRampToValueAtTime(1000, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        } else if (type === 'wrong') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(200, now);
            osc.frequency.linearRampToValueAtTime(100, now + 0.2);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.2);
            osc.start(now);
            osc.stop(now + 0.2);
        } else if (type === 'boom') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(100, now);
            osc.frequency.exponentialRampToValueAtTime(30, now + 0.3);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        }
    }
}

class Particle {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.life = 1.0;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;

        switch (type) {
            case 'thrust':
                this.color = `rgba(0, 242, 254, ${this.life})`;
                this.size = Math.random() * 3 + 1;
                this.decay = 0.05;
                break;
            case 'explosion':
                this.color = `rgba(255, 69, 0, ${this.life})`;
                this.size = Math.random() * 5 + 2;
                this.decay = 0.02;
                this.vx *= 3;
                this.vy *= 3;
                break;
            case 'spark':
                this.color = `rgba(255, 215, 0, ${this.life})`;
                this.size = Math.random() * 2;
                this.decay = 0.03;
                break;
        }
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= this.decay;

        if (this.type === 'thrust') {
            this.color = `rgba(0, 242, 254, ${this.life})`;
        } else if (this.type === 'explosion') {
            this.color = `rgba(255, ${Math.floor(this.life * 69)}, 0, ${this.life})`;
        } else {
            this.color = `rgba(255, 255, 255, ${this.life})`;
        }
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.limit = 200;
    }

    emit(x, y, count, type) {
        for (let i = 0; i < count; i++) {
            if (this.particles.length < this.limit) {
                this.particles.push(new Particle(x, y, type));
            }
        }
    }

    update() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update();
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        this.particles.forEach(p => p.draw(ctx));
    }
}

class InputHandler {
    constructor(canvas) {
        this.canvas = canvas;
        this.touch = { x: 0, y: 0, active: false, id: null };
        this.pinch = { active: false, dist: 0, startDist: 0 };
        this.swipe = { startX: 0, startY: 0, endX: 0, endY: 0, active: false };

        // Unified event listeners
        this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
        this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
        this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });

        // Mouse fallback for testing
        this.canvas.addEventListener('mousedown', this.handleMouseDown.bind(this));
        this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
        this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this));

        this.onTap = null;
        this.onSwipe = null;
        this.onZoom = null;
    }

    getDistance(t1, t2) {
        const dx = t1.clientX - t2.clientX;
        const dy = t1.clientY - t2.clientY;
        return Math.sqrt(dx * dx + dy * dy);
    }

    handleTouchStart(e) {
        e.preventDefault();
        if (e.touches.length === 1) {
            const t = e.touches[0];
            this.touch.active = true;
            this.touch.x = t.clientX;
            this.touch.y = t.clientY;
            this.touch.id = t.identifier;

            // Swipe start
            this.swipe.startX = t.clientX;
            this.swipe.startY = t.clientY;
            this.swipe.active = true;
        } else if (e.touches.length === 2) {
            this.pinch.active = true;
            this.pinch.startDist = this.getDistance(e.touches[0], e.touches[1]);
        }
    }

    handleTouchMove(e) {
        e.preventDefault();
        if (e.touches.length === 1 && this.touch.active) {
            const t = e.touches[0];
            this.touch.x = t.clientX;
            this.touch.y = t.clientY;
        } else if (e.touches.length === 2 && this.pinch.active) {
            const newDist = this.getDistance(e.touches[0], e.touches[1]);
            const delta = newDist - this.pinch.startDist;
            if (this.onZoom) this.onZoom(delta);
            this.pinch.startDist = newDist; // continuous zoom
        }
    }

    handleTouchEnd(e) {
        e.preventDefault();
        if (this.touch.active && e.changedTouches[0].identifier === this.touch.id) {
            this.touch.active = false;

            // Swipe detection
            this.swipe.endX = e.changedTouches[0].clientX;
            this.swipe.endY = e.changedTouches[0].clientY;
            const dx = this.swipe.endX - this.swipe.startX;
            const dy = this.swipe.endY - this.swipe.startY;

            if (Math.abs(dx) > 30 || Math.abs(dy) > 30) {
                if (this.onSwipe) this.onSwipe(dx, dy);
            } else {
                // It was a tap
                if (this.onTap) this.onTap(this.swipe.endX, this.swipe.endY);
            }
        }
        if (e.touches.length < 2) {
            this.pinch.active = false;
        }
    }

    // Mouse Fallbacks (simplified)
    handleMouseDown(e) {
        this.touch.active = true;
        this.touch.x = e.clientX;
        this.touch.y = e.clientY;
        this.swipe.startX = e.clientX;
        this.swipe.startY = e.clientY;
        this.swipe.active = true;
    }
    handleMouseMove(e) {
        if (!this.touch.active) return;
        this.touch.x = e.clientX;
        this.touch.y = e.clientY;
    }
    handleMouseUp(e) {
        if (!this.touch.active) return;
        this.touch.active = false;
        const dx = e.clientX - this.swipe.startX;
        const dy = e.clientY - this.swipe.startY;
        if (Math.abs(dx) > 30 || Math.abs(dy) > 30) {
            if (this.onSwipe) this.onSwipe(dx, dy);
        } else {
            if (this.onTap) this.onTap(e.clientX, e.clientY);
        }
    }
}

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.state = STATES.MENU;
        this.lastTime = 0;

        this.audio = new AudioController();
        this.particles = new ParticleSystem();
        this.camera = { x: 0, y: 0, zoom: 1 };

        // Stars
        this.stars = Array.from({ length: 200 }, () => ({
            x: Math.random() * 2000 - 1000,
            y: Math.random() * 2000 - 1000,
            size: Math.random() * 2,
            blink: Math.random()
        }));

        this.planets = PLANET_DATA.map((p, i) => ({ ...p, angle: Math.random() * Math.PI * 2, index: i }));

        // Mode Data
        this.ship = { x: 0, y: 0, vx: 0, vy: 0, angle: 0, radius: 15 };
        this.asteroids = [];
        this.lives = 3;
        this.score = 0;

        this.quiz = { questions: [], current: 0, score: 0, lives: 3 };
        this.learnIndex = 0;

        // Missions
        this.mission = { active: null, completed: 0 };
        this.pickMission();

        this.input = new InputHandler(this.canvas);

        window.addEventListener('resize', () => this.resize());
        this.resize();
        this.setupUI();
        requestAnimationFrame(this.loop.bind(this));
    }

    setupUI() {
        window.game = this; // Global access for click handlers

        this.input.onTap = (x, y) => {
            this.audio.play('tap');
            if (this.state === STATES.EXPLORE) {
                const wx = (x - this.width / 2) / this.camera.zoom - this.camera.x;
                const wy = (y - this.height / 2) / this.camera.zoom - this.camera.y;

                this.particles.emit(wx, wy, 5, 'spark');

                this.planets.forEach(p => {
                    const dx = wx - (Math.cos(p.angle) * p.distance);
                    const dy = wy - (Math.sin(p.angle) * p.distance);
                    if (Math.sqrt(dx * dx + dy * dy) < p.radius * 2) {
                        this.openPlanetModal(p);
                        this.checkMission(p.name);
                    }
                });
            }
        };

        this.input.onZoom = (delta) => {
            if (this.state === STATES.EXPLORE) {
                this.camera.zoom = Math.max(0.4, Math.min(2.0, this.camera.zoom + delta * 0.005));
            }
        };

        this.input.onSwipe = (dx, dy) => {
            if (this.state === STATES.EXPLORE) {
                this.camera.x += dx / this.camera.zoom;
                this.camera.y += dy / this.camera.zoom;
            } else if (this.state === STATES.SURVIVAL) {
                this.ship.vx += dx * 0.05;
                this.ship.vy += dy * 0.05;
                this.audio.play('tap');
                this.particles.emit(this.ship.x, this.ship.y, 8, 'thrust');
            } else if (this.state === STATES.LEARN) {
                if (dx < -50) this.nextCard();
                else if (dx > 50) this.prevCard();
            }
        }
    }

    // --- State Management ---
    setState(newState) {
        this.state = newState;
        this.audio.play('tap');

        // Defaults
        document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.modal').forEach(el => el.classList.add('hidden'));
        document.getElementById('hud').classList.add('hidden');
        document.getElementById('lives-display').classList.add('hidden');

        if (newState === STATES.MENU) {
            document.getElementById('main-menu').classList.add('active');
        }
        else if (newState === STATES.EXPLORE) {
            document.getElementById('hud').classList.remove('hidden');
        }
        else if (newState === STATES.QUIZ) {
            this.startQuiz();
            document.getElementById('quiz-screen').classList.add('active');
        }
        else if (newState === STATES.LEARN) {
            this.startLearn();
            document.getElementById('learn-screen').classList.add('active');
        }
        else if (newState === STATES.SURVIVAL) {
            this.startSurvival();
            document.getElementById('hud').classList.remove('hidden');
            document.getElementById('lives-display').classList.remove('hidden');
        }
        else if (newState === STATES.GAME_OVER) {
            document.getElementById('game-over').classList.add('active');
            document.getElementById('final-score').innerText = `Puntos: ${Math.floor(this.score)}`;
        }
    }

    // --- Explore Modal Logic ---
    openPlanetModal(planet) {
        const m = document.getElementById('planet-modal');
        document.getElementById('modal-title').innerText = planet.name;
        document.getElementById('modal-facts').innerHTML = `<ul>${planet.facts.map(f => `<li>${f}</li>`).join('')}</ul>`;

        // Mini Quiz Setup
        const q = planet.miniQuiz;
        document.getElementById('mini-quiz-q').innerText = q.q;
        const optsContainer = document.getElementById('mini-quiz-opts');
        optsContainer.innerHTML = '';
        q.opts.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-btn';
            btn.innerText = opt;
            btn.onclick = () => {
                if (i === q.correct) {
                    btn.classList.add('correct');
                    this.audio.play('success');
                } else {
                    btn.classList.add('wrong');
                    this.audio.play('wrong');
                }
            };
            optsContainer.appendChild(btn);
        });

        m.classList.remove('hidden');
    }

    closePlanetModal() {
        document.getElementById('planet-modal').classList.add('hidden');
    }

    // --- Quiz Logic ---
    startQuiz() {
        // Shuffle and pick 10
        this.quiz.questions = [...QUIZ_DATA].sort(() => 0.5 - Math.random()).slice(0, 10);
        this.quiz.current = 0;
        this.quiz.score = 0;
        this.quiz.lives = 3;
        this.updateQuizUI();
    }

    updateQuizUI() {
        if (this.quiz.lives <= 0) {
            this.score = this.quiz.score * 100;
            this.setState(STATES.GAME_OVER);
            return;
        }
        if (this.quiz.current >= this.quiz.questions.length) {
            this.score = this.quiz.score * 100; // Final Score
            this.setState(STATES.GAME_OVER);
            return;
        }

        const q = this.quiz.questions[this.quiz.current];
        document.getElementById('quiz-question').innerText = q.q;
        document.getElementById('quiz-progress').innerText = `Pregunta ${this.quiz.current + 1}/${this.quiz.questions.length}`;
        document.getElementById('quiz-lives').innerText = '❤️'.repeat(this.quiz.lives);

        const container = document.getElementById('quiz-options');
        container.innerHTML = '';
        q.opts.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-btn';
            btn.innerText = opt;
            btn.onclick = () => this.answerQuiz(btn, i === q.correct);
            container.appendChild(btn);
        });
    }

    answerQuiz(btn, isCorrect) {
        if (isCorrect) {
            btn.classList.add('correct');
            this.audio.play('success');
            this.quiz.score++;
        } else {
            btn.classList.add('wrong');
            this.audio.play('wrong');
            this.quiz.lives--;
        }
        setTimeout(() => {
            this.quiz.current++;
            this.updateQuizUI();
        }, 1000);
    }

    // --- Learn Logic ---
    startLearn() {
        this.learnIndex = 0;
        this.updateCarousel();
    }

    updateCarousel() {
        const p = PLANET_DATA[this.learnIndex];
        document.getElementById('learn-title').innerText = p.name;
        document.getElementById('learn-icon').style.color = p.color;
        document.getElementById('learn-facts').innerHTML = `<ul>${p.facts.map(f => `<li>${f}</li>`).join('')}</ul>`;
    }

    nextCard() {
        this.learnIndex = (this.learnIndex + 1) % PLANET_DATA.length;
        this.audio.play('tap');
        this.updateCarousel();
    }
    prevCard() {
        this.learnIndex = (this.learnIndex - 1 + PLANET_DATA.length) % PLANET_DATA.length;
        this.audio.play('tap');
        this.updateCarousel();
    }

    // --- Survival Logic ---
    startSurvival() {
        this.ship = { x: 0, y: 0, vx: 0, vy: 0, radius: 15 };
        this.asteroids = [];
        this.score = 0;
        this.lives = 3;
        this.survivalTime = 0;
    }

    // --- Mission Logic ---
    pickMission() {
        const available = MISSIONS_DATA.filter(m => m !== this.mission.active);
        this.mission.active = available[Math.floor(Math.random() * available.length)];
        this.showMissionToast(this.mission.active.text);
    }

    checkMission(targetName) {
        if (!this.mission.active) return;

        if (this.mission.active.target === targetName) {
            this.audio.play('success');
            this.particles.emit(this.width / 2, this.height / 2, 50, 'explosion'); // Confetti
            this.mission.completed++;
            this.showMissionToast("¡Misión Cumplida! +100 Pts");
            setTimeout(() => this.pickMission(), 3000);
        }
    }

    showMissionToast(text) {
        const hud = document.getElementById('hud');
        let toast = document.getElementById('mission-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'mission-toast';
            hud.appendChild(toast);
        }
        toast.innerText = text;
        toast.className = 'show';
        setTimeout(() => toast.className = '', 5000);
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width * window.devicePixelRatio;
        this.canvas.height = this.height * window.devicePixelRatio;
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    update(dt) {
        if (this.state === STATES.EXPLORE || this.state === STATES.MENU) {
            this.planets.forEach(p => p.angle += p.speed * (dt / 16));
        }

        if (this.state === STATES.SURVIVAL) {
            this.ship.x += this.ship.vx;
            this.ship.y += this.ship.vy;
            this.ship.vx *= 0.95;
            this.ship.vy *= 0.95;

            const limit = 400;
            this.ship.x = Math.max(-limit, Math.min(limit, this.ship.x));
            this.ship.y = Math.max(-limit, Math.min(limit, this.ship.y));

            this.survivalTime += dt;
            if (Math.random() < 0.05 + (this.score * 0.0001)) {
                const angle = Math.random() * Math.PI * 2;
                const dist = 600;
                this.asteroids.push({
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    vx: -Math.cos(angle) * (2 + Math.random() * 3),
                    vy: -Math.sin(angle) * (2 + Math.random() * 3),
                    radius: 10 + Math.random() * 20
                });
            }

            document.getElementById('lives-display').innerText = '❤️'.repeat(this.lives);
            document.getElementById('score-display').innerText = Math.floor(this.score);

            for (let i = this.asteroids.length - 1; i >= 0; i--) {
                const a = this.asteroids[i];
                a.x += a.vx;
                a.y += a.vy;

                if (Math.abs(a.x) > 700 || Math.abs(a.y) > 700) {
                    this.asteroids.splice(i, 1);
                    this.score += 10;
                    continue;
                }

                const dx = this.ship.x - a.x;
                const dy = this.ship.y - a.y;
                if (Math.sqrt(dx * dx + dy * dy) < 15 + a.radius) {
                    this.asteroids.splice(i, 1);
                    this.particles.emit(a.x, a.y, 20, 'explosion');
                    this.lives--;
                    this.audio.play('boom');
                    if (this.lives <= 0) this.setState(STATES.GAME_OVER);
                }
            }
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = '#050510';
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Stars
        this.ctx.fillStyle = '#FFF';
        this.stars.forEach(s => {
            const opacity = 0.3 + Math.abs(Math.sin(Date.now() * 0.001 + s.blink));
            this.ctx.globalAlpha = opacity;
            this.ctx.fillRect(this.width / 2 + (s.x - this.camera.x * 0.5) % this.width,
                this.height / 2 + (s.y - this.camera.y * 0.5) % this.height, s.size, s.size);
        });
        this.ctx.globalAlpha = 1.0;

        this.ctx.save();
        if (this.state === STATES.EXPLORE) {
            this.ctx.translate(this.width / 2, this.height / 2);
            this.ctx.scale(this.camera.zoom, this.camera.zoom);
            this.ctx.translate(this.camera.x, this.camera.y);
            this.drawSystem();
            this.particles.draw(this.ctx);
        } else if (this.state === STATES.SURVIVAL) {
            this.ctx.translate(this.width / 2, this.height / 2);
            this.ctx.translate(-this.ship.x * 0.5, -this.ship.y * 0.5); // Subtle follow
            this.drawSurvival();
            this.particles.draw(this.ctx);
        } else {
            this.ctx.translate(this.width / 2, this.height / 2);
            this.ctx.scale(0.8, 0.8);
            this.drawSystem();
        }
        this.ctx.restore();
    }

    drawSurvival() {
        this.ctx.strokeStyle = '#333';
        this.ctx.strokeRect(-400, -400, 800, 800);

        // Ship
        this.ctx.save();
        this.ctx.translate(this.ship.x, this.ship.y);
        const angle = Math.atan2(this.ship.vy, this.ship.vx);
        this.ctx.rotate(angle + Math.PI / 2); // Point forward

        this.ctx.fillStyle = '#0F0';
        this.ctx.beginPath();
        // Triangle Ship
        this.ctx.moveTo(0, -15);
        this.ctx.lineTo(10, 15);
        this.ctx.lineTo(0, 10);
        this.ctx.lineTo(-10, 15);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.restore();

        // Asteroids
        this.ctx.fillStyle = '#888';
        this.asteroids.forEach(a => {
            this.ctx.beginPath();
            this.ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    drawSystem() {
        this.planets.forEach(p => {
            // Orbit
            if (p.distance > 0) {
                this.ctx.beginPath();
                this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
                this.ctx.arc(0, 0, p.distance, 0, Math.PI * 2);
                this.ctx.stroke();
            }

            const px = Math.cos(p.angle) * p.distance;
            const py = Math.sin(p.angle) * p.distance;

            // Saturn Rings (Behind)
            if (p.name === "Saturno") {
                this.ctx.save();
                this.ctx.translate(px, py);
                this.ctx.rotate(Math.PI / 4);
                this.ctx.beginPath();
                this.ctx.strokeStyle = 'rgba(200, 200, 200, 0.4)';
                this.ctx.lineWidth = 4;
                this.ctx.ellipse(0, 0, p.radius * 2.2, p.radius * 0.8, 0, 0, Math.PI * 2);
                this.ctx.stroke();
                this.ctx.strokeStyle = 'rgba(200, 200, 200, 0.2)';
                this.ctx.lineWidth = 10;
                this.ctx.ellipse(0, 0, p.radius * 1.8, p.radius * 0.6, 0, 0, Math.PI * 2);
                this.ctx.stroke();
                this.ctx.restore();
            }

            // Planet (Gradient 3D)
            this.ctx.shadowBlur = 0; // Performance
            const grad = this.ctx.createRadialGradient(px - p.radius * 0.3, py - p.radius * 0.3, p.radius * 0.1, px, py, p.radius);
            grad.addColorStop(0, p.color);
            grad.addColorStop(0.5, p.color);
            grad.addColorStop(1, '#000');

            this.ctx.beginPath();
            this.ctx.fillStyle = grad;
            this.ctx.arc(px, py, p.radius, 0, Math.PI * 2);
            this.ctx.fill();

            // Kawaii Face
            this.ctx.fillStyle = '#000';
            this.ctx.beginPath();
            this.ctx.arc(px - p.radius * 0.3, py - p.radius * 0.1, p.radius * 0.15, 0, Math.PI * 2);
            this.ctx.arc(px + p.radius * 0.3, py - p.radius * 0.1, p.radius * 0.15, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.beginPath();
            this.ctx.arc(px, py + p.radius * 0.1, p.radius * 0.5, 0.1, Math.PI - 0.1);
            this.ctx.stroke();

            // Saturn Rings (Front - partial to create depth illusion if needed, but simple is fine)
            // Keeping it simple for performance

            // Label
            this.ctx.fillStyle = 'rgba(255,255,255,0.8)';
            this.ctx.font = '14px Comic Neue';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(p.name, px, py + p.radius + 20);
        });
    }

    loop(timestamp) {
        const dt = timestamp - this.lastTime;
        this.lastTime = timestamp;
        this.update(dt);
        this.draw();
        requestAnimationFrame(this.loop.bind(this));
    }
}

window.addEventListener('load', () => { new Game(); });
