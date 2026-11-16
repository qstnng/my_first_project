// Сумма любого количества аргументов через rest parameters
function sum(...numbers) {
    let total = 0;
    for (const num of numbers) {
        total += num;
    }
    return total;
}

// Создание пользователя с деструктуризацией и значением по умолчанию для email
function createUser({ name, age, email = "не указан" }) {
    return `Пользователь: ${name}, возраст: ${age}, email: ${email}`;
}

// Замыкание: секретное сообщение доступно только при верном пароле
function secretMessage(password, message) {
    const secretPassword = password;
    const secretText = message;
    return function (inputPassword) {
        if (inputPassword === secretPassword) {
            return secretText;
        }
        return "Доступ запрещен";
    };
}

// Композиция функций: применяем справа налево (как в математике)
function compose(...functions) {
    return function (...args) {
        let result = functions[functions.length - 1](...args);
        for (let i = functions.length - 2; i >= 0; i--) {
            result = functions[i](result);
        }
        return result;
    };
}

// Аналог Array.prototype.map
function myMap(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }
    return result;
}

// Аналог Array.prototype.filter
function myFilter(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }
    }
    return result;
}

// Аналог Array.prototype.reduce
function myReduce(array, callback, initialValue) {
    let accumulator;
    let startIndex;
    if (initialValue !== undefined) {
        accumulator = initialValue;
        startIndex = 0;
    } else {
        if (array.length === 0) {
            throw new TypeError('Reduce of empty array with no initial value');
        }
        accumulator = array[0];
        startIndex = 1;
    }
    for (let i = startIndex; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }
    return accumulator;
}

// Каррирование: превращает fn(a, b, c) в fn(a)(b)(c)
function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }
        return function (...nextArgs) {
            return curried.apply(this, args.concat(nextArgs));
        };
    };
}

// Мемоизация: кэшируем результаты по строковому ключу аргументов
function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        }
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

// Дебаунсинг: вызов только после паузы в delay мс
function debounce(fn, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}

// Троттлинг: вызов не чаще, чем раз в interval мс
function throttle(fn, interval) {
    let lastCall = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastCall >= interval) {
            lastCall = now;
            return fn.apply(this, args);
        }
    };
}

// Валидатор пароля: проверяет минимальную длину, наличие цифр и заглавных букв
function createValidator(options) {
    const { minLength = 8, requireDigit = true, requireUppercase = true } = options;
    return function (password) {
        const errors = [];
        if (typeof password !== 'string' || password.length < minLength) {
            errors.push(`Длина должна быть не менее ${minLength} символов`);
        }
        if (requireDigit && !/\d/.test(password)) {
            errors.push('Должна быть хотя бы одна цифра');
        }
        if (requireUppercase && !/[A-ZА-ЯЁ]/.test(password)) {
            errors.push('Должна быть хотя бы одна заглавная буква');
        }
        return {
            valid: errors.length === 0,
            errors: errors
        };
    };
}