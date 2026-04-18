const promptEl = document.getElementById("prompt");
const cardEl = document.getElementById("card");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");
const statusEl = document.getElementById("status");
const counterEl = document.getElementById("counter");

let currentPrompt = "";

function showStatus(text) {
    statusEl.textContent = text;
    statusEl.classList.add("show");
    clearTimeout(showStatus._t);
    showStatus._t = setTimeout(() => statusEl.classList.remove("show"), 1800);
}

async function generatePrompt() {
    generateBtn.disabled = true;
    try {
        const res = await fetch("/api/prompt");
        if (!res.ok) throw new Error("Сервер не отвечает");
        const data = await res.json();

        currentPrompt = data.prompt;
        promptEl.textContent = currentPrompt;
        copyBtn.disabled = false;

        cardEl.classList.remove("flash");
        void cardEl.offsetWidth;
        cardEl.classList.add("flash");

        if (data.total) {
            counterEl.textContent = `Всего промтов в базе: ${data.total}`;
        }
    } catch (err) {
        promptEl.textContent = "Упс, что-то сломалось. Попробуй ещё раз.";
        console.error(err);
    } finally {
        generateBtn.disabled = false;
    }
}

async function copyPrompt() {
    if (!currentPrompt) return;
    try {
        await navigator.clipboard.writeText(currentPrompt);
        showStatus("Скопировано в буфер обмена!");
    } catch {
        const ta = document.createElement("textarea");
        ta.value = currentPrompt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showStatus("Скопировано!");
    }
}

generateBtn.addEventListener("click", generatePrompt);
copyBtn.addEventListener("click", copyPrompt);
