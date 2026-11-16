document.addEventListener("DOMContentLoaded", () => {
    // Задача 1: Базовые события
    const basicBtn = document.getElementById("basic-btn");
    const basicOutput = document.getElementById("basic-output");
    const colorBox = document.getElementById("color-box");
    const mouseOutput = document.getElementById("mouse-output");

    let clickCount = 0;
    basicBtn.addEventListener("click", () => {
        clickCount++;
        basicOutput.textContent = `Статус: нажатий ${clickCount}`;
    });

    colorBox.addEventListener("mouseover", () => {
        colorBox.style.background = "#ffd966";
    });
    colorBox.addEventListener("mouseout", () => {
        colorBox.style.background = "#ddd";
    });

    colorBox.addEventListener("mousemove", (e) => {
        const rect = colorBox.getBoundingClientRect();
        const x = Math.round(e.clientX - rect.left);
        const y = Math.round(e.clientY - rect.top);
        mouseOutput.textContent = `Координаты мыши: x ${x}, y ${y}`;
    });

    // Задача 2: События клавиатуры
    const keyInput = document.getElementById("key-input");
    const keyOutput = document.getElementById("key-output");

    keyInput.addEventListener("keydown", (e) => {
        if (e.ctrlKey && e.key.toLowerCase() === "s") {
            e.preventDefault();
            keyOutput.textContent = "Перехвачено: Ctrl + S";
            return;
        }
        if (e.altKey && e.key.toLowerCase() === "c") {
            keyOutput.textContent = "Перехвачено: Alt + C";
            return;
        }
        if (e.shiftKey && e.key.toLowerCase() === "a") {
            keyOutput.textContent = "Перехвачено: Shift + A";
            return;
        }
        keyOutput.textContent = `Нажата клавиша: ${e.key} (код: ${e.code})`;
    });

    // Задача 3: Делегирование событий
    const itemList = document.getElementById("item-list");
    itemList.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete")) {
            const item = e.target.closest(".item");
            if (item) item.remove();
            return;
        }
        const item = e.target.closest(".item");
        if (item && itemList.contains(item)) {
            item.classList.toggle("selected");
        }
    });

    // Задача 4: Предотвращение поведения
    const preventLink = document.getElementById("prevent-link");
    const preventForm = document.getElementById("prevent-form");
    const preventionOutput = document.getElementById("prevention-output");

    preventLink.addEventListener("click", (e) => {
        e.preventDefault();
        preventionOutput.textContent = "Переход по ссылке отменён";
    });

    preventForm.addEventListener("submit", (e) => {
        e.preventDefault();
        preventionOutput.textContent = "Отправка формы отменена";
    });

    // Задача 5: Кастомные события
    const triggerCustom = document.getElementById("trigger-custom");
    const multipleListeners = document.getElementById("multiple-listeners");
    const customOutput = document.getElementById("custom-output");
    const customTarget = document.getElementById("task5");

    let listenersAdded = false;

    triggerCustom.addEventListener("click", () => {
        const event = new CustomEvent("myCustomEvent", {
            detail: { message: "Привет из кастомного события", time: Date.now() }
        });
        customTarget.dispatchEvent(event);
    });

    customTarget.addEventListener("myCustomEvent", (e) => {
        customOutput.textContent = `Кастомное событие: ${e.detail.message}`;
    });

    multipleListeners.addEventListener("click", () => {
        if (listenersAdded) {
            customOutput.textContent = "Обработчики уже добавлены";
            return;
        }
        listenersAdded = true;
        customTarget.addEventListener("myCustomEvent", () => {
            customOutput.textContent += " | Слушатель 2";
        });
        customTarget.addEventListener("myCustomEvent", () => {
            customOutput.textContent += " | Слушатель 3";
        });
        customOutput.textContent = "Добавлены 2 дополнительных обработчика";
    });

    // Задача 6: События загрузки
    const loadImageBtn = document.getElementById("load-image");
    const loadErrorBtn = document.getElementById("load-error");
    const imageContainer = document.getElementById("image-container");
    const loadingOutput = document.getElementById("loading-output");

    loadImageBtn.addEventListener("click", () => {
        imageContainer.innerHTML = "";
        const img = document.createElement("img");
        img.alt = "Пример";
        img.src = "https://picsum.photos/200/120";
        img.addEventListener("load", () => {
            loadingOutput.textContent = "Статус загрузки: изображение загружено";
        });
        img.addEventListener("error", () => {
            loadingOutput.textContent = "Статус загрузки: ошибка изображения";
        });
        imageContainer.appendChild(img);
    });

    loadErrorBtn.addEventListener("click", () => {
        imageContainer.innerHTML = "";
        const img = document.createElement("img");
        img.alt = "Ошибка";
        img.src = "https://example.com/nonexistent-image-12345.jpg";
        img.addEventListener("load", () => {
            loadingOutput.textContent = "Статус загрузки: изображение загружено";
        });
        img.addEventListener("error", () => {
            loadingOutput.textContent = "Статус загрузки: ошибка загрузки (симуляция)";
        });
        imageContainer.appendChild(img);
    });

    // Задача 7: Таймеры и асинхронные события
    const startTimer = document.getElementById("start-timer");
    const stopTimer = document.getElementById("stop-timer");
    const debounceBtn = document.getElementById("debounce-btn");
    const throttleBtn = document.getElementById("throttle-btn");
    const timerOutput = document.getElementById("timer-output");
    const asyncOutput = document.getElementById("async-output");

    let timerId = null;
    let seconds = 0;

    startTimer.addEventListener("click", () => {
        if (timerId !== null) return;
        timerId = setInterval(() => {
            seconds++;
            timerOutput.textContent = `Таймер: ${seconds}`;
        }, 1000);
    });

    stopTimer.addEventListener("click", () => {
        clearInterval(timerId);
        timerId = null;
    });

    let debounceTimeout = null;
    debounceBtn.addEventListener("click", () => {
        if (debounceTimeout) clearTimeout(debounceTimeout);
        asyncOutput.textContent = "Debounce: ожидание 500мс...";
        debounceTimeout = setTimeout(() => {
            asyncOutput.textContent = `Debounce: выполнен в ${new Date().toLocaleTimeString()}`;
        }, 500);
    });

    let lastThrottle = 0;
    throttleBtn.addEventListener("click", () => {
        const now = Date.now();
        if (now - lastThrottle >= 1000) {
            lastThrottle = now;
            asyncOutput.textContent = `Throttle: выполнен в ${new Date().toLocaleTimeString()}`;
        } else {
            asyncOutput.textContent = `Throttle: слишком часто, подождите ${Math.ceil((1000 - (now - lastThrottle)) / 1000)}с`;
        }
    });
});