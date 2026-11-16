function logTest(name, passed, message = '') {
    const div = document.createElement('div');
    div.className = `test-result ${passed ? 'success' : 'test-failure'}`;
    div.innerHTML = `<strong>${name}</strong>: ${passed ? '✅ Успех' : '❌ Ошибка'} ${message}`;
    document.getElementById('tasks-section').appendChild(div);
    console.log(`${name}: ${passed ? 'OK' : 'FAIL'}`, message);
}

async function runTests() {
    console.log('Запуск тестов асинхронных операций');

    // Тест 1: createBasicPromise resolve
    try {
        const res = await createBasicPromise(true);
        logTest('Промис резолвится', res === "Успех!", res);
    } catch (e) {
        logTest('Промис резолвится', false, e.message);
    }

    // Тест 2: createBasicPromise reject
    try {
        await createBasicPromise(false);
        logTest('Промис реджектится', false, 'Не выбросил ошибку');
    } catch (e) {
        logTest('Промис реджектится', e.message === "Ошибка!", e.message);
    }

    // Тест 3: delayWithPromise
    try {
        const start = Date.now();
        await delayWithPromise(200);
        const duration = Date.now() - start;
        logTest('delayWithPromise задерживает', duration >= 190, `${duration}мс`);
    } catch (e) {
        logTest('delayWithPromise', false, e.message);
    }

    // Тест 4: API доступ
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const data = await res.json();
        logTest('API работает', !!data.id, `ID: ${data.id}`);
    } catch (e) {
        logTest('API работает', false, e.message);
    }

    console.log('Тесты завершены');
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(runTests, 1000);
});