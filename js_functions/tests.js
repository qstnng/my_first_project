// Функция для вывода результатов тестов
function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    const resultElement = document.createElement('div');
    resultElement.className = `test-result ${isEqual ? 'success' : 'error'}`;

    resultElement.innerHTML = `
        <strong>${testName}</strong>
        ${isEqual ? 'УСПЕХ' : 'ОШИБКА'}<br>
        Ожидалось: ${JSON.stringify(expected)}<br>
        Получено: ${JSON.stringify(actual)}
    `;

    document.getElementById('testResults').appendChild(resultElement);
    console.log(`${testName}:`, isEqual ? 'УСПЕХ' : 'ОШИБКА', { expected, actual });
}

// Запуск всех тестов
function runAllTests() {
    console.log('=== ЗАПУСК ТЕСТОВ ===');

    runTest('sum(1, 2, 3)', sum(1, 2, 3), 6);
    runTest('sum()', sum(), 0);
    runTest('sum(10)', sum(10), 10);
    runTest('sum(1, -2, 3.5)', sum(1, -2, 3.5), 2.5);

    runTest(
        'createUser({name:"Иван", age:25})',
        createUser({ name: "Иван", age: 25 }),
        "Пользователь: Иван, возраст: 25, email: не указан"
    );
    runTest(
        'createUser({name:"Анна", age:30, email:"a@b.ru"})',
        createUser({ name: "Анна", age: 30, email: "a@b.ru" }),
        "Пользователь: Анна, возраст: 30, email: a@b.ru"
    );

    const checkSecret = secretMessage('qwerty', 'Секрет');
    runTest('secretMessage верный пароль', checkSecret('qwerty'), 'Секрет');
    runTest('secretMessage неверный пароль', checkSecret('123'), 'Доступ запрещен');

    const addOne = x => x + 1;
    const double = x => x * 2;
    const composed = compose(addOne, double);
    runTest('compose(addOne, double)(5)', composed(5), 11);
    const composedEmpty = compose();
    runTest('compose()(5)', composedEmpty(5), 5);

    runTest('myMap([1,2,3], x=>x*2)', myMap([1, 2, 3], x => x * 2), [2, 4, 6]);
    runTest('myMap([], x=>x)', myMap([], x => x), []);
    runTest('myMap([1,2,3], (x,i)=>x+i)', myMap([1, 2, 3], (x, i) => x + i), [1, 3, 5]);

    runTest('myFilter([1,2,3,4], x=>x%2===0)', myFilter([1, 2, 3, 4], x => x % 2 === 0), [2, 4]);
    runTest('myFilter([], x=>true)', myFilter([], x => true), []);
    runTest('myFilter([1,2,3], (x,i)=>i>0)', myFilter([1, 2, 3], (x, i) => i > 0), [2, 3]);

    runTest('myReduce([1,2,3], (a,b)=>a+b, 0)', myReduce([1, 2, 3], (a, b) => a + b, 0), 6);
    runTest('myReduce([1,2,3], (a,b)=>a+b)', myReduce([1, 2, 3], (a, b) => a + b), 6);
    runTest('myReduce([], (a,b)=>a+b, 10)', myReduce([], (a, b) => a + b, 10), 10);

    const add3 = (a, b, c) => a + b + c;
    const curriedAdd = curry(add3);
    runTest('curry(add3)(1)(2)(3)', curriedAdd(1)(2)(3), 6);
    runTest('curry(add3)(1,2)(3)', curriedAdd(1, 2)(3), 6);
    runTest('curry(add3)(1)(2,3)', curriedAdd(1)(2, 3), 6);
    runTest('curry(add3)(1,2,3)', curriedAdd(1, 2, 3), 6);

    let callCount = 0;
    const slowSquare = memoize(n => { callCount++; return n * n; });
    slowSquare(5);
    slowSquare(5);
    runTest('memoize кэширует (кол-во вызовов)', callCount, 1);
    runTest('memoize результат', slowSquare(5), 25);
    slowSquare(6);
    runTest('memoize новый аргумент (кол-во вызовов)', callCount, 2);

    let debounceCount = 0;
    const debounced = debounce(() => { debounceCount++; }, 50);
    debounced();
    debounced();
    debounced();
    setTimeout(() => {
        runTest('debounce вызвался 1 раз', debounceCount, 1);
    }, 120);

    let throttleCount = 0;
    const throttled = throttle(() => { throttleCount++; }, 50);
    throttled();
    throttled();
    throttled();
    runTest('throttle сразу вызвался 1 раз', throttleCount, 1);

    const validator = createValidator({ minLength: 8, requireDigit: true, requireUppercase: true });
    runTest('validator("Password1") valid', validator("Password1").valid, true);
    runTest('validator("password1") valid', validator("password1").valid, false);
    runTest('validator("Password") valid', validator("Password").valid, false);
    runTest('validator("Pass1") valid', validator("Pass1").valid, false);
    runTest('validator("Password1") errors.length', validator("Password1").errors.length, 0);

    console.log('=== ТЕСТИРОВАНИЕ ЗАВЕРШЕНО ===');
}

// Демонстрация в консоли
function demonstrateFunctions() {
    console.log('\n=== ДЕМОНСТРАЦИЯ ФУНКЦИЙ ===');
    console.log('sum(1,2,3,4,5):', sum(1, 2, 3, 4, 5));
    console.log('createUser:', createUser({ name: "Мария", age: 22 }));
    const check = secretMessage('pass', 'Тайна');
    console.log('secretMessage("pass")("pass"):', check('pass'));
    console.log('secretMessage("pass")("wrong"):', check('wrong'));
    console.log('compose(x=>x+1, x=>x*2)(5):', compose(x => x + 1, x => x * 2)(5));
    console.log('myMap([1,2,3], x=>x*x):', myMap([1, 2, 3], x => x * x));
    console.log('myFilter([1,2,3,4,5], x=>x>2):', myFilter([1, 2, 3, 4, 5], x => x > 2));
    console.log('myReduce([1,2,3,4], (a,b)=>a*b, 1):', myReduce([1, 2, 3, 4], (a, b) => a * b, 1));
    console.log('curry((a,b,c)=>a+b+c)(1)(2)(3):', curry((a, b, c) => a + b + c)(1)(2)(3));
    console.log('validator("Hello123"):', createValidator({ minLength: 8 })( "Hello123"));
}

// Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
    runAllTests();
    demonstrateFunctions();
});