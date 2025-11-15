const $ = id => document.getElementById(id);
let time = 25 * 60; timer = null;

function updateDisplay() {
    const minutes = String(Math.floor(time / 60)).padStart(2, "0");
    const seconds = String(time % 60).padStart(2, "0");
    $("timer").textContent = `${minutes}:${seconds}`;
}

$("start").onclick = () => {
    if (!timer) {
        timer = setInterval(() => {
            if (time > 0) {
                time--;
                updateDisplay();
            } else {
                clearInterval(timer);
            }
        }, 1000);
    }
};

$("pause").onclick = () => { clearInterval(timer); timer = null; };
$("reset").onclick = () => {
    clearInterval(timer); timer = null; time = 25 * 60; updateDisplay(); };

updateDisplay();