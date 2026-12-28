const board = document.getElementById("board");
const signal = document.getElementById("signal");
const status = document.getElementById("signal-status");
const pulseCount = document.getElementById("pulse-count");
const explorer = document.getElementById("explorer");
const title = document.getElementById("topic-title");
const description = document.getElementById("topic-text");

let timer;
let count = 0;
signal.addEventListener("click", function () {
    clearTimeout(timer);
    count += 1;
    pulseCount.textContent = String(count).padStart(2, "0");
    board.classList.remove("pulse");
    void board.offsetWidth;
    board.classList.add("pulse");
    status.textContent = "SIGNAL SENT";
    timer = setTimeout(function () {
        board.classList.remove("pulse");
        status.textContent = "STANDBY";
    }, 1100);
});

if (window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    const surface = board.querySelector(".board-inner");
    let frame = 0;
    surface.addEventListener("pointermove", function (event) {
        if (frame) return;
        const x = event.clientX;
        const y = event.clientY;
        frame = requestAnimationFrame(function () {
            const rect = surface.getBoundingClientRect();
            board.style.setProperty("--mx", (x - rect.left) / rect.width * 100 + "%");
            board.style.setProperty("--my", (y - rect.top) / rect.height * 100 + "%");
            frame = 0;
        });
    });
    surface.addEventListener("pointerleave", function () {
        cancelAnimationFrame(frame);
        frame = 0;
        board.style.setProperty("--mx", "50%");
        board.style.setProperty("--my", "50%");
    });
}

const topics = {
    hardware: {
        title: "Computer architecture",
        text: "How digital logic and processor design turn instructions into meaningful computation."
    },
    silicon: {
        title: "Semiconductor technology",
        text: "How materials, fabrication, and chip design shape the devices we use."
    },
    photonics: {
        title: "Photonics",
        text: "How light can be used to process information and make computing more efficient."
    }
};

const buttons = explorer.querySelectorAll(".topic");
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selected = button.dataset.topic;
        explorer.dataset.mode = selected;
        buttons.forEach(function (item) {
            item.setAttribute("aria-pressed", String(item === button));
        });
        title.textContent = topics[selected].title;
        description.textContent = topics[selected].text;
    });
});
