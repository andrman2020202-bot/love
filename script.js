const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");

let clicks = 0;

// Поставить кнопку "Нет" рядом с "Да"
function placeNearYes() {
    const yesRect = yesBtn.getBoundingClientRect();

    noBtn.style.position = "fixed";

    noBtn.style.left =
        (yesRect.right + 15) + "px";

    noBtn.style.top =
        yesRect.top + "px";
}

// Телепорт без выхода за экран
function moveButton() {

    const rect = noBtn.getBoundingClientRect();

    const padding = 20;

    const maxX =
        window.innerWidth -
        rect.width -
        padding;

    const maxY =
        window.innerHeight -
        rect.height -
        padding;

    const minX = padding;
    const minY = padding;

    const randomX =
        Math.floor(
            Math.random() *
            (maxX - minX)
        ) + minX;

    const randomY =
        Math.floor(
            Math.random() *
            (maxY - minY)
        ) + minY;

    noBtn.style.left =
        randomX + "px";

    noBtn.style.top =
        randomY + "px";
}

// После полной загрузки
window.addEventListener("load", () => {
    placeNearYes();
});

// ПК
noBtn.addEventListener(
    "mouseenter",
    moveButton
);

// Телефон
noBtn.addEventListener(
    "touchstart",
    (e) => {
        e.preventDefault();
        moveButton();
    }
);

// Если смогли нажать
noBtn.addEventListener(
    "click",
    () => {

        clicks++;

        if (clicks % 5 === 0) {
            message.innerHTML =
                "🤢 Фу бяка";
        }

        moveButton();
    }
);

// Кнопка ДА
yesBtn.addEventListener(
    "click",
    () => {

        document.body.innerHTML = `
        <div class="love-screen">
            ❤️ Ты теперь моя девочка ❤️
            <div class="sub-text">
                Теперь официально 💖
            </div>
        </div>
        `;
    }
);

// При изменении размера экрана
window.addEventListener(
    "resize",
    () => {

        const rect =
            noBtn.getBoundingClientRect();

        // Если вдруг вылезла
        if (
            rect.right > window.innerWidth ||
            rect.bottom > window.innerHeight
        ) {
            moveButton();
        }
    }
);