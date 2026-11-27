const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

// Задание 1: Базовые GET запросы
async function fetchGetRequest() {
    const output = document.getElementById('get-output');
    const dataContainer = document.getElementById('get-data');

    // Очистка предыдущих результатов
    dataContainer.innerHTML = '';
    output.textContent = 'Загрузка...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);
        if (!response.ok) throw new Error(`HTTP ошибка: ${response.status}`);
        const data = await response.json();
        output.textContent = `Заголовок поста: ${data.title}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchJsonData() {
    const output = document.getElementById('get-output');
    const dataContainer = document.getElementById('get-data');

    // Очистка предыдущих результатов
    dataContainer.innerHTML = '';
    output.textContent = 'Загрузка пользователей...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        if (!response.ok) throw new Error(`HTTP ошибка: ${response.status}`);
        const users = await response.json();

        users.slice(0, 5).forEach(user => {
            const card = document.createElement('div');
            card.className = 'user-card';
            card.innerHTML = `
                <h4>${user.name}</h4>
                <p>Email: ${user.email}</p>
                <p>Телефон: ${user.phone}</p>
            `;
            dataContainer.appendChild(card);
        });
        output.textContent = `Загружено пользователей: ${users.length} (показаны первые 5)`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchWithError() {
    const output = document.getElementById('get-output');
    const dataContainer = document.getElementById('get-data');

    // Очистка предыдущих результатов
    dataContainer.innerHTML = '';
    output.textContent = 'Тест ошибки...';
    output.className = 'output';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/nonexistent-url-12345');
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status} (ресурс не найден)`);
        }
    } catch (error) {
        output.textContent = `Перехвачена ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

function setupGetRequests() {
    document.getElementById('fetch-get').addEventListener('click', fetchGetRequest);
    document.getElementById('fetch-json').addEventListener('click', fetchJsonData);
    document.getElementById('fetch-error').addEventListener('click', fetchWithError);
}

// Задание 2: POST, PUT, DELETE
async function fetchPostRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'Отправка POST...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify({ title: 'Новый пост', body: 'Текст поста', userId: 1 })
        });
        const data = await response.json();
        output.textContent = `Создан пост ID: ${data.id}\nЗаголовок: ${data.title}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchPutRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'Отправка PUT...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify({ id: 1, title: 'Обновленный пост', body: 'Новый текст', userId: 1 })
        });
        const data = await response.json();
        output.textContent = `Пост обновлен (PUT):\nЗаголовок: ${data.title}\nТекст: ${data.body}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchPatchRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'Отправка PATCH...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json; charset=UTF-8' },
            body: JSON.stringify({ title: 'Только заголовок изменен' })
        });
        const data = await response.json();
        output.textContent = `Пост обновлен (PATCH):\nЗаголовок: ${data.title}\nОстальные поля сохранены`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchDeleteRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'Отправка DELETE...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, { method: 'DELETE' });
        if (response.ok) {
            output.textContent = `Пост успешно удален. Статус: ${response.status}`;
            output.className = 'output success';
        } else {
            throw new Error(`Не удалось удалить. Статус: ${response.status}`);
        }
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

function setupCrudRequests() {
    document.getElementById('fetch-post').addEventListener('click', fetchPostRequest);
    document.getElementById('fetch-put').addEventListener('click', fetchPutRequest);
    document.getElementById('fetch-patch').addEventListener('click', fetchPatchRequest);
    document.getElementById('fetch-delete').addEventListener('click', fetchDeleteRequest);
}

// Задание 3: Заголовки и параметры
async function fetchWithHeaders() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Отправка с заголовками...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/posts`, {
            headers: {
                'X-Custom-Header': 'MyValue',
                'Authorization': 'Bearer my-fake-token'
            }
        });
        const data = await response.json();
        output.textContent = `Запрос с кастомными заголовками успешен.\nПолучено элементов: ${data.length}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchWithAuth() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Имитация авторизации...';
    output.className = 'output';
    try {
        const token = btoa('user:password');
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            headers: { 'Authorization': `Basic ${token}` }
        });
        const data = await response.json();
        output.textContent = `Авторизованный запрос выполнен.\nПост: ${data.title}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchWithParams() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Запрос с параметрами...';
    output.className = 'output';
    try {
        const url = new URL(`${API_BASE_URL}/posts`);
        url.searchParams.append('userId', '1');
        url.searchParams.append('_limit', '3');
        const response = await fetch(url);
        const data = await response.json();
        output.textContent = `Запрос с параметрами выполнен.\nНайдено постов пользователя 1: ${data.length}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchWithTimeout() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Запрос с таймаутом...';
    output.className = 'output';
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 100);
    try {
        await fetch(`${API_BASE_URL}/posts`, { signal: controller.signal });
        clearTimeout(timeoutId);
        output.textContent = 'Запрос успел выполниться.';
        output.className = 'output success';
    } catch (error) {
        if (error.name === 'AbortError') {
            output.textContent = 'Запрос отменен по таймауту (100мс).';
            output.className = 'output error';
        } else {
            output.textContent = `Ошибка: ${error.message}`;
            output.className = 'output error';
        }
    }
}

function setupHeadersRequests() {
    document.getElementById('fetch-headers').addEventListener('click', fetchWithHeaders);
    document.getElementById('fetch-auth').addEventListener('click', fetchWithAuth);
    document.getElementById('fetch-params').addEventListener('click', fetchWithParams);
    document.getElementById('fetch-timeout').addEventListener('click', fetchWithTimeout);
}

// Задание 4: Обработка ответов (ИСПРАВЛЕНО)
async function fetchStatus() {
    const output = document.getElementById('response-output');
    const dataContainer = document.getElementById('response-data');
    dataContainer.innerHTML = '';
    output.textContent = 'Проверка статуса...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);
        output.textContent = `Статус: ${response.status} (${response.statusText})\nУспешно: ${response.ok}`;
        output.className = response.ok ? 'output success' : 'output error';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchHeadersResponse() {
    const output = document.getElementById('response-output');
    const dataContainer = document.getElementById('response-data');
    dataContainer.innerHTML = '';
    output.textContent = 'Чтение заголовков ответа...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);
        let headersText = 'Заголовки ответа:\n';
        response.headers.forEach((value, key) => {
            headersText += `${key}: ${value}\n`;
        });
        output.textContent = headersText;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchBlob() {
    const output = document.getElementById('response-output');
    const dataContainer = document.getElementById('response-data');
    dataContainer.innerHTML = '';
    output.textContent = 'Загрузка Blob...';
    output.className = 'output';
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/guide/');
        const blob = await response.blob();
        output.textContent = `Получен Blob.\nТип: ${blob.type}\nРазмер: ${blob.size} байт`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchFormData() {
    const output = document.getElementById('response-output');
    const dataContainer = document.getElementById('response-data');
    dataContainer.innerHTML = '';
    output.textContent = 'Отправка FormData...';
    output.className = 'output';
    try {
        const formData = new FormData();
        formData.append('title', 'Пост из FormData');
        formData.append('userId', '1');
        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        output.textContent = `FormData отправлена.\nОтвет сервера: ${JSON.stringify(data)}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

function setupResponseRequests() {
    document.getElementById('fetch-status').addEventListener('click', fetchStatus);
    document.getElementById('fetch-headers-response').addEventListener('click', fetchHeadersResponse);
    document.getElementById('fetch-blob').addEventListener('click', fetchBlob);
    document.getElementById('fetch-formdata').addEventListener('click', fetchFormData);
}

// Задание 5: Обработка ошибок
async function fetchNetworkError() {
    const output = document.getElementById('error-output');
    output.textContent = 'Симуляция сетевой ошибки...';
    output.className = 'output';
    try {
        await fetch('https://nonexistent-domain-12345.xyz/api');
    } catch (error) {
        output.textContent = `Сетевая ошибка (TypeError): ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchHttpError() {
    const output = document.getElementById('error-output');
    output.textContent = 'Симуляция HTTP ошибки 404...';
    output.className = 'output';
    try {
        const response = await fetch(`${API_BASE_URL}/nonexistent`);
        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status} ${response.statusText}`);
        }
    } catch (error) {
        output.textContent = `HTTP ошибка перехвачена: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchAbort() {
    const output = document.getElementById('error-output');
    output.textContent = 'Отмена запроса через AbortController...';
    output.className = 'output';
    const controller = new AbortController();
    const signal = controller.signal;

    setTimeout(() => controller.abort(), 50);

    try {
        await fetch(`${API_BASE_URL}/posts`, { signal });
        output.textContent = 'Запрос выполнен.';
        output.className = 'output success';
    } catch (error) {
        if (error.name === 'AbortError') {
            output.textContent = 'Запрос был отменен (AbortError).';
            output.className = 'output error';
        } else {
            output.textContent = `Ошибка: ${error.message}`;
            output.className = 'output error';
        }
    }
}

async function fetchRetry() {
    const output = document.getElementById('error-output');
    output.textContent = 'Повторные попытки (retry)...';
    output.className = 'output';
    const maxRetries = 3;
    const url = 'https://nonexistent-domain-12345.xyz/api';

    for (let i = 1; i <= maxRetries; i++) {
        output.textContent = `Попытка ${i} из ${maxRetries}...`;
        try {
            await fetch(url);
            output.textContent = 'Успешно!';
            output.className = 'output success';
            return;
        } catch (error) {
            if (i === maxRetries) {
                output.textContent = `Все ${maxRetries} попытки провалились.\nОшибка: ${error.message}`;
                output.className = 'output error';
            } else {
                await new Promise(res => setTimeout(res, 500));
            }
        }
    }
}

function setupErrorRequests() {
    document.getElementById('fetch-network-error').addEventListener('click', fetchNetworkError);
    document.getElementById('fetch-http-error').addEventListener('click', fetchHttpError);
    document.getElementById('fetch-abort').addEventListener('click', fetchAbort);
    document.getElementById('fetch-retry').addEventListener('click', fetchRetry);
}

// Задание 6: Параллельные запросы
async function fetchPromiseAll() {
    const output = document.getElementById('parallel-output');
    output.textContent = 'Запуск Promise.all...';
    output.className = 'output';
    try {
        const start = performance.now();
        const results = await Promise.all([
            fetch(`${API_BASE_URL}/posts/1`).then(r => r.json()),
            fetch(`${API_BASE_URL}/users/1`).then(r => r.json()),
            fetch(`${API_BASE_URL}/todos/1`).then(r => r.json())
        ]);
        const time = Math.round(performance.now() - start);
        output.textContent = `Promise.all завершен за ${time}мс.\nПост: ${results[0].title}\nПользователь: ${results[1].name}\nЗадача: ${results[2].title}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchPromiseRace() {
    const output = document.getElementById('parallel-output');
    output.textContent = 'Запуск Promise.race...';
    output.className = 'output';
    try {
        const start = performance.now();
        const fastest = await Promise.race([
            fetch(`${API_BASE_URL}/posts/1`).then(r => ({ type: 'Пост', data: r })).then(() => 'Пост'),
            fetch(`${API_BASE_URL}/users/1`).then(r => ({ type: 'Юзер', data: r })).then(() => 'Юзер'),
            fetch(`${API_BASE_URL}/todos/1`).then(r => ({ type: 'Задача', data: r })).then(() => 'Задача')
        ]);
        const time = Math.round(performance.now() - start);
        output.textContent = `Promise.race выиграл: ${fastest} за ${time}мс`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchSequential() {
    const output = document.getElementById('parallel-output');
    output.textContent = 'Последовательные запросы...';
    output.className = 'output';
    try {
        const start = performance.now();

        output.textContent = 'Запрос 1...';
        const res1 = await fetch(`${API_BASE_URL}/posts/1`).then(r => r.json());

        output.textContent = 'Запрос 2...';
        const res2 = await fetch(`${API_BASE_URL}/users/1`).then(r => r.json());

        output.textContent = 'Запрос 3...';
        const res3 = await fetch(`${API_BASE_URL}/todos/1`).then(r => r.json());

        const time = Math.round(performance.now() - start);
        output.textContent = `Последовательные запросы завершены за ${time}мс.\nПост: ${res1.title}\nЮзер: ${res2.name}\nЗадача: ${res3.title}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

function setupParallelRequests() {
    document.getElementById('fetch-all').addEventListener('click', fetchPromiseAll);
    document.getElementById('fetch-race').addEventListener('click', fetchPromiseRace);
    document.getElementById('fetch-sequential').addEventListener('click', fetchSequential);
}

// Задание 7: Реальные сценарии
async function fetchUserPosts() {
    const output = document.getElementById('scenario-output');
    const container = document.getElementById('scenario-data');
    output.textContent = 'Загрузка пользователя и его постов...';
    output.className = 'output';
    container.innerHTML = '';
    try {
        const userRes = await fetch(`${API_BASE_URL}/users/1`);
        const user = await userRes.json();

        const postsRes = await fetch(`${API_BASE_URL}/posts?userId=${user.id}`);
        const posts = await postsRes.json();

        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `<h4>${user.name}</h4><p>Email: ${user.email}</p>`;
        container.appendChild(userCard);

        posts.slice(0, 3).forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            postCard.innerHTML = `<h4>${post.title}</h4><p>${post.body}</p>`;
            container.appendChild(postCard);
        });

        output.textContent = `Пользователь ${user.name} имеет ${posts.length} постов (показаны 3).`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchSearch() {
    const output = document.getElementById('scenario-output');
    const container = document.getElementById('scenario-data');
    output.textContent = 'Поиск постов по слову "qui"...';
    output.className = 'output';
    container.innerHTML = '';
    try {
        const res = await fetch(`${API_BASE_URL}/posts?q=qui`);
        const posts = await res.json();

        posts.slice(0, 3).forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            postCard.innerHTML = `<h4>${post.title}</h4><p>${post.body.slice(0, 50)}...</p>`;
            container.appendChild(postCard);
        });

        output.textContent = `Найдено постов: ${posts.length} (показаны 3).`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

async function fetchUploadSimulation() {
    const output = document.getElementById('scenario-output');
    const progressFill = document.getElementById('progress-fill');
    const container = document.getElementById('scenario-data');
    container.innerHTML = '';
    output.textContent = 'Симуляция загрузки файла...';
    output.className = 'output';
    progressFill.style.width = '0%';

    try {
        for (let i = 10; i <= 100; i += 30) {
            progressFill.style.width = `${i}%`;
            output.textContent = `Загрузка... ${i}%`;
            await new Promise(res => setTimeout(res, 500));
        }
        progressFill.style.width = '100%';
        output.textContent = 'Загрузка завершена успешно!';
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

let cache = {};
async function fetchCacheRequests() {
    const output = document.getElementById('scenario-output');
    const container = document.getElementById('scenario-data');
    container.innerHTML = '';
    output.textContent = 'Запрос с кэшированием (нажмите 2 раза)...';
    output.className = 'output';
    const url = `${API_BASE_URL}/posts/1`;

    try {
        if (cache[url]) {
            output.textContent = `Данные из кэша: ${cache[url].title}`;
            output.className = 'output success';
            return;
        }

        const res = await fetch(url);
        const data = await res.json();
        cache[url] = data;

        output.textContent = `Данные с сервера (сохранено в кэш): ${data.title}`;
        output.className = 'output success';
    } catch (error) {
        output.textContent = `Ошибка: ${error.message}`;
        output.className = 'output error';
    }
}

function setupScenarioRequests() {
    document.getElementById('fetch-user-posts').addEventListener('click', fetchUserPosts);
    document.getElementById('fetch-search').addEventListener('click', fetchSearch);
    document.getElementById('fetch-upload').addEventListener('click', fetchUploadSimulation);
    document.getElementById('fetch-cache').addEventListener('click', fetchCacheRequests);
}

// Инициализация всех обработчиков
document.addEventListener('DOMContentLoaded', () => {
    setupGetRequests();
    setupCrudRequests();
    setupHeadersRequests();
    setupResponseRequests();
    setupErrorRequests();
    setupParallelRequests();
    setupScenarioRequests();
});