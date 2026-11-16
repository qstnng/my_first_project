// 1. Создание элемента с текстом и классом
function createElement(tag, text = "", className = "") {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
}

// 2. Добавление элемента в конец родителя
function appendTo(parent, child) {
    parent.appendChild(child);
    return child;
}

// 3. Вставка элемента перед указанным
function insertBefore(parent, newEl, refEl) {
    parent.insertBefore(newEl, refEl);
    return newEl;
}

// 4. Удаление элемента
function removeElement(el) {
    if (el && el.parentNode) {
        el.parentNode.removeChild(el);
        return true;
    }
    return false;
}

// 5. Замена элемента
function replaceElement(oldEl, newEl) {
    oldEl.parentNode.replaceChild(newEl, oldEl);
    return newEl;
}

// 6. Клонирование элемента (глубокое)
function cloneElement(el, deep = true) {
    return el.cloneNode(deep);
}

// 7. Изменение текста элемента
function setText(el, text) {
    el.textContent = text;
    return el;
}

// 8. Установка/снятие класса (toggle)
function toggleClass(el, className) {
    el.classList.toggle(className);
    return el.classList.contains(className);
}

// 9. Поиск всех элементов по селектору внутри родителя
function findAll(parent, selector) {
    return Array.from(parent.querySelectorAll(selector));
}

// 10. Получение/установка атрибута
function setAttribute(el, name, value) {
    el.setAttribute(name, value);
    return el.getAttribute(name);
}

// 11. Очистка содержимого элемента
function clearElement(el) {
    while (el.firstChild) {
        el.removeChild(el.firstChild);
    }
    return el;
}

// 12. Перемещение элемента в другой родитель
function moveElement(el, newParent) {
    newParent.appendChild(el);
    return el;
}

// 13. Подсчёт детей элемента
function countChildren(el) {
    return el.children.length;
}

// 14. Поиск ближайшего родителя по селектору
function closestParent(el, selector) {
    return el.closest(selector);
}

// 15. Динамическое создание списка из массива
function createList(items, parent) {
    const ul = document.createElement("ul");
    items.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
    parent.appendChild(ul);
    return ul;
}