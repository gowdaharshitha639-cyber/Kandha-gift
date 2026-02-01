function openGift() {
    const gift = document.querySelector('.gift-box');
    const music = document.getElementById('valentineMusic');

    if (!gift.classList.contains('open')) {
        gift.classList.add('open');
        music.play();
        
        // Confetti explosion!
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#ffaabb', '#ffffff']
        });
    } else {
        gift.classList.remove('open');
        music.pause();
    }
}

// Sparkle background logic
const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i = 0; i < 60; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vY: Math.random() * 1 + 0.5,
        size: Math.random() * 2 + 1
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    particles.forEach(p => {
        p.y += p.vY;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });
    requestAnimationFrame(animate);
}
animate();