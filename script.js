// Mouse Click (Event Delegation)
document.getElementById("main").addEventListener("click", e => {
    if (e.target.classList.contains("keys")) {
        play(e.target.dataset.key);
    }
});

// Keyboard Press
document.addEventListener("keydown", e => {
    const key = e.key.toUpperCase();
    if (key >= "A" && key <= "Z") {
        play(key);
    }
});

// Play Function
function play(letter) {
    const audio = document.getElementById(letter);
    const btn = document.querySelector(`[data-key="${letter}"]`);

    if (!audio) return;

    audio.currentTime = 0;
    audio.play();

    btn.classList.add("active");
    setTimeout(() => btn.classList.remove("active"), 120);
}
