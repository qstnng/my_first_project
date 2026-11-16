// Задание 1: Основы промисов
function createBasicPromise(shouldResolve = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldResolve) resolve("Успех!");
            else reject(new Error("Ошибка!"));
        }, 1000);
    });
}

function handleBasicPromise() {
    const output = document.getElementById("promise-output");
    output.textContent = "Загрузка...";
    createBasicPromise(true)
        .then((result) => {
            output.textContent = `Результат: ${result}`;
            output.className = "output success";
        })
        .catch((error) => {
            output.textContent = `Ошибка: ${error.message}`;
            output.className = "output error";
        });
}

function createPromiseChain() {
    const output = document.getElementById("promise-output");
    output.textContent = "Цепочка запущена...";
    const delay = (ms, val) => new Promise((res) => setTimeout(() => res(val), ms));

    delay(500, "Шаг 1")
        .then((res1) => {
            output.textContent = res1;
            return delay(500, "Шаг 2");
        })
        .then((res2) => {
            output.textContent += ` -> ${res2}`;
            return delay(500, "Шаг 3");
        })
        .then((res3) => {
            output.textContent += ` -> ${res3}`;
            output.className = "output success";
        });
}

function handlePromiseError() {
    const output = document.getElementById("promise-output");
    output.textContent = "Загрузка с ошибкой...";
    createBasicPromise(false)
        .then((res) => {
            output.textContent = res;
        })
        .catch((error) => {
            output.textContent = `Перехвачена ошибка: ${error.message}`;
            output.className = "output error";
        });
}

function setupPromiseEvents() {
    document.getElementById("basic-promise").addEventListener("click", handleBasicPromise);
    document.getElementById("promise-chain").addEventListener("click", createPromiseChain);
    document.getElementById("promise-error").addEventListener("click", handlePromiseError);
}

// Задание 2: Async/Await
async function basicAsyncAwait() {
    const output = document.getElementById("async-output");
    output.textContent = "Ожидание async...";
    try {
        const result = await createBasicPromise(true);
        output.textContent = `Async результат: ${result}`;
        output.className = "output success";
    } catch (e) {
        output.textContent = e.message;
        output.className = "output error";
    }
}

async function handleAsyncError() {
    const output = document.getElementById("async-output");
    output.textContent = "Ожидание ошибки...";
    try {
        await createBasicPromise(false);
    } catch (error) {
        output.textContent = `Async перехват: ${error.message}`;
        output.className = "output error";
    }
}

async function parallelAsyncExecution() {
    const output = document.getElementById("async-output");
    output.textContent = "Параллельный запуск...";
    const start = performance.now();

    try {
        const results = await Promise.all([
            createBasicPromise(true),
            new Promise(res => setTimeout(() => res("Промис 2"), 800)),
            new Promise(res => setTimeout(() => res("Промис 3"), 600))
        ]);
        const end = performance.now();
        output.textContent = `Результаты: ${results.join(", ")}\nВремя: ${Math.round(end - start)}мс`;
        output.className = "output success";
    } catch (e) {
        output.textContent = e.message;
        output.className = "output error";
    }
}

function setupAsyncEvents() {
    document.getElementById("basic-async").addEventListener("click", basicAsyncAwait);
    document.getElementById("async-error").addEventListener("click", handleAsyncError);
    document.getElementById("async-parallel").addEventListener("click", parallelAsyncExecution);
}

// Задание 3: Работа с API
async function fetchUsers() {
    const output = document.getElementById("api-output");
    const container = document.getElementById("api-data");
    output.textContent = "Загрузка пользователей...";
    container.innerHTML = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const users = await response.json();

        users.slice(0, 4).forEach(user => {
            const card = document.createElement("div");
            card.className = "user-card";
            card.innerHTML = `<h4>${user.name}</h4><p>Email: ${user.email}</p>`;
            container.appendChild(card);
        });

        output.textContent = `Загружено: ${users.length} пользователей (отображены 4)`;
        output.className = "output success";
    } catch (error) {
        output.textContent = `Ошибка API: ${error.message}`;
        output.className = "output error";
    }
}

async function createPost() {
    const output = document.getElementById("api-output");
    output.textContent = "Отправка поста...";
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify({
                title: "Новый пост",
                body: "Текст нового поста",
                userId: 1
            })
        });
        const data = await response.json();
        output.textContent = `Пост создан. ID: ${data.id}\nЗаголовок: ${data.title}`;
        output.className = "output success";
    } catch (error) {
        output.textContent = `Ошибка при создании: ${error.message}`;
        output.className = "output error";
    }
}

async function testApiError() {
    const output = document.getElementById("api-output");
    output.textContent = "Тест ошибки...";
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/nonexistent-url");
        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
    } catch (error) {
        output.textContent = `Перехвачено: ${error.message}`;
        output.className = "output error";
    }
}

function setupApiEvents() {
    document.getElementById("fetch-users").addEventListener("click", fetchUsers);
    document.getElementById("fetch-post").addEventListener("click", createPost);
    document.getElementById("fetch-error").addEventListener("click", testApiError);
}

// Задание 4: Таймеры
let intervalId;
let intervalCount = 0;

function startAsyncInterval() {
    if (intervalId) return;
    const output = document.getElementById("interval-output");
    intervalCount = 0;

    intervalId = setInterval(() => {
        intervalCount++;
        output.textContent = `Интервал: ${intervalCount}`;
    }, 1000);
}

function stopAsyncInterval() {
    clearInterval(intervalId);
    intervalId = null;
    document.getElementById("interval-output").textContent = "Интервал остановлен";
}

function delayWithPromise(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function testDelay() {
    const output = document.getElementById("timer-output");
    output.textContent = "Начало задержки...";

    await delayWithPromise(1000);
    output.textContent = "Прошло 1 сек";

    await delayWithPromise(1000);
    output.textContent = "Прошло 2 сек";

    await delayWithPromise(1000);
    output.textContent = "Задержка 3 сек завершена!";
    output.className = "output success";
}

function setupTimerEvents() {
    document.getElementById("start-interval").addEventListener("click", startAsyncInterval);
    document.getElementById("stop-interval").addEventListener("click", stopAsyncInterval);
    document.getElementById("delay-promise").addEventListener("click", testDelay);
}

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
    setupPromiseEvents();
    setupAsyncEvents();
    setupApiEvents();
    setupTimerEvents();
});