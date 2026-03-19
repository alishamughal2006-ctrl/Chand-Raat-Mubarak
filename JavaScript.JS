function openCard() {
    document.getElementById("frontPage").style.display = "none";
    document.getElementById("cardPage").style.display = "block";

    startFireworks();
    startTyping();
}

/* Typing Effect */
let text = "✨ Eid Coming Soon ✨";
let i = 0;

function startTyping() {
    let el = document.getElementById("typingText");

    let interval = setInterval(() => {
        if (i < text.length) {
            el.innerHTML += text.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, 80);
}

/* Fireworks */
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let colors = ["#ff4d4d", "#ffff66", "#66ffcc", "#66a3ff", "#ff99ff"];

function createFirework() {
    for (let i = 0; i < 30; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height / 2,
            vx: Math.random() * 3 - 1.5,
            vy: Math.random() * 3 - 1.5,
            alpha: 1,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    document.getElementById("fireSound").play();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(p.x, p.y, 3, 3);

        if (p.alpha <= 0) particles.splice(i, 1);
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
}

function startFireworks() {
    setInterval(createFirework, 1200);
}

animate();