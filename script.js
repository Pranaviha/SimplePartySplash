const submitBtn = document.getElementById("submitBtn");
const usernameInput = document.getElementById("username");
const greetingText = document.getElementById("greetingText");
const inputSection = document.getElementById("inputSection");
const greetingSection = document.getElementById("greetingSection");
const loader = document.getElementById("loader");
const resetBtn = document.getElementById("resetBtn");
const music = document.getElementById("bgMusic");

// 🎊 Party Popper Burst Function
function partyPopper(x = window.innerWidth / 2, y = window.innerHeight / 2) {
    const colors = ["#FFD700", "#00FFFF", "#FF69B4", "#FFFFFF", "#FF4500"];

    for (let i = 0; i < 80; i++) {
        const particle = document.createElement("div");

        particle.style.position = "fixed";
        particle.style.width = Math.random() * 8 + 4 + "px";
        particle.style.height = Math.random() * 15 + 5 + "px";
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = x + "px";
        particle.style.top = y + "px";
        particle.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
        particle.style.pointerEvents = "none";

        const angle = Math.random() * 2 * Math.PI;
        const velocity = Math.random() * 6 + 4;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity;

        particle.animate([
            { transform: `translate(0,0) rotate(0deg)`, opacity: 1 },
            { transform: `translate(${dx * 50}px, ${dy * 50}px) rotate(720deg)`, opacity: 0 }
        ], {
            duration: 1200,
            easing: "cubic-bezier(0.1, 0.7, 0.1, 1)"
        });

        document.body.appendChild(particle);

        setTimeout(() => particle.remove(), 1200);
    }
}

// 🎉 Sparkle Shower
function sparkleRain() {
    for (let i = 0; i < 60; i++) {
        const sparkle = document.createElement("div");

        sparkle.style.position = "fixed";
        sparkle.style.width = "6px";
        sparkle.style.height = "6px";
        sparkle.style.background = "white";
        sparkle.style.borderRadius = "50%";
        sparkle.style.left = Math.random() * window.innerWidth + "px";
        sparkle.style.top = "-10px";
        sparkle.style.opacity = 0.8;

        sparkle.animate([
            { transform: "translateY(0px)", opacity: 1 },
            { transform: `translateY(${window.innerHeight}px)`, opacity: 0 }
        ], {
            duration: 2000,
            easing: "linear"
        });

        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 2000);
    }
}

submitBtn.addEventListener("click", processName);
usernameInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") processName();
});

function processName() {
    const name = usernameInput.value.trim();
    if (!name) return;

    loader.style.display = "block";
    submitBtn.style.display = "none";

    setTimeout(() => {
        loader.style.display = "none";
        inputSection.classList.add("hidden");
        greetingSection.classList.remove("hidden");

        greetingText.textContent = `🎉 Hello, ${name}! 🎉`;

        music.play();

        // 💥 Multiple party bursts
        partyPopper(window.innerWidth / 2, window.innerHeight / 2);
        setTimeout(() => partyPopper(window.innerWidth * 0.3, window.innerHeight * 0.5), 300);
        setTimeout(() => partyPopper(window.innerWidth * 0.7, window.innerHeight * 0.5), 600);

        sparkleRain();

    }, 1000);
}

resetBtn.addEventListener("click", () => {
    greetingSection.classList.add("hidden");
    inputSection.classList.remove("hidden");
    submitBtn.style.display = "inline-block";
    usernameInput.value = "";
});