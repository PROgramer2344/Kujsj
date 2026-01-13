const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Burung
let bird = {
    x: 80,
    y: 250,
    radius: 15,
    velocity: 0,
    gravity: 0.6,
    jump: -9
};

// Pipa
let pipes = [];
let frame = 0;
let score = 0;
let gameOver = false;

// Kontrol
document.addEventListener("click", fly);
document.addEventListener("keydown", e => {
    if (e.code === "Space") fly();
});

function fly() {
    if (!gameOver) {
        bird.velocity = bird.jump;
    }
}

// Update Game
function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Burung
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    ctx.beginPath();
    ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.closePath();

    // Tambah pipa
    if (frame % 90 === 0) {
        let gap = 130;
        let top = Math.random() * 200 + 40;
        pipes.push({
            x: canvas.width,
            top: top,
            bottom: canvas.height - top - gap,
            scored: false
        });
    }

    // Gambar & cek pipa
    pipes.forEach((pipe, i) => {
        pipe.x -= 2;

        ctx.fillStyle = "green";
        ctx.fillRect(pipe.x, 0, 40, pipe.top);
        ctx.fillRect(pipe.x, canvas.height - pipe.bottom, 40, pipe.bottom);

        // Tabrakan
        if (
            bird.x + bird.radius > pipe.x &&
            bird.x - bird.radius < pipe.x + 40 &&
            (bird.y - bird.radius < pipe.top ||
             bird.y + bird.radius > canvas.height - pipe.bottom)
        ) {
            gameOver = true;
        }

        // Skor
        if (!pipe.scored && pipe.x + 40 < bird.x) {
            score++;
            pipe.scored = true;
        }

        if (pipe.x < -40) {
            pipes.splice(i, 1);
        }
    });

    // Skor
    ctx.fillStyle = "#000";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 25);

    // Game Over
    if (bird.y > canvas.height || bird.y < 0) {
        gameOver = true;
    }

    if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "30px Arial";
        ctx.fillText("GAME OVER", 90, 250);
        ctx.font = "16px Arial";
        ctx.fillText("Refresh halaman untuk main lagi", 85, 280);
        return;
    }

    frame++;
    requestAnimationFrame(update);
}

update();